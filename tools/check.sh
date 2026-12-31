#!/bin/bash
# The full check: syntax first, then rules, saves, pacing and project files, then the browser.
# The quick tests run on four processes, each taking the next test when it is free (tools/side.js, 2026-12-30), and after them the browser groups, four at once (0.84.0). Both halves at the same time would slow each other past their time limits.
# Between them, when the rules changed since main: do the saves of the last ten builds load (tools/pastsaves.js; owner, 2026-12-31)? A line "Old saves: skip" in a commit message leaves that out. It needs the whole history (git fetch --unshallow).
# Usage: bash tools/check.sh [quick]   quick leaves out the browser. Before a push quick and the browser groups the change touches; all of it runs on GitHub, and that counts before a merge into main (owner's pick, 2026-12-31).
# Needs Node 22, Playwright and Chrome or Chromium.
cd "$(dirname "$0")/.." || exit 1
for f in js/*.js sw.js tools/*.js tests/*.js; do node --check "$f" || { echo "SYNTAX ERROR: $f"; exit 1; }; done
W=$(mktemp -d); s=$(date +%s); fail=0; b=
node tools/side.js > "$W/tests" 2>&1 || fail=1
base=$(git merge-base origin/main HEAD 2>/dev/null)
if [ "$1" = quick ]; then :
elif [ -z "$base" ]; then echo "old saves: origin/main is not here, so there is nothing to compare with"; fail=1
elif git diff --quiet "$base" -- js/rules.js js/story.js; then echo "old saves: the rules did not change"
elif git log "$base"..HEAD --format=%B | grep -qx "Old saves: skip"; then echo "old saves: skipped, as the owner decided for this push"
else node tools/pastsaves.js "$base" > "$W/past" 2>&1 || fail=1; grep -vE '^- ' "$W/past"; fi
[ "$1" = quick ] || { b=1; timeout 1500 node tests/browser.js > "$W/browser" 2>&1 || fail=1; }
grep -E '^not ok|^# (pass|fail)|^away:|^  error:' "$W/tests"; [ -z "$b" ] || grep -E '^(FAIL|SEEN|HALT|AGAIN|BROKE|ERR|browser|TypeError|ReferenceError)|tests/browser\.js:[0-9]|waiting for' "$W/browser"   # a tap that times out: also what it waited for, and the line and column it stands at
echo "time: $(( $(date +%s) - s )) s, $([ $fail = 0 ] && echo ALL OK || echo FAILURES)"; rm -r "$W"; exit $fail
