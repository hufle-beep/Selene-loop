#!/bin/bash
# The full check before every push: syntax first, then rules, saves, pacing, project files and the browser at the same time.
# Usage: bash tools/check.sh [quick]   quick leaves out the browser; only the full check counts before a push.
# Needs Node 22, Playwright and Chrome or Chromium.
cd "$(dirname "$0")/.." || exit 1
for f in js/*.js sw.js tools/*.js tests/*.js; do node --check "$f" || { echo "SYNTAX ERROR: $f"; exit 1; }; done
W=$(mktemp -d); s=$(date +%s); fail=0; b=
node --test tests/*.test.js > "$W/tests" 2>&1 & a=$!
[ "$1" = quick ] || { timeout 300 node tests/browser.js > "$W/browser" 2>&1 & b=$!; }
wait $a || fail=1; [ -z "$b" ] || wait $b || fail=1
grep -E '^\s*not ok|^# (pass|fail|week)|error:' "$W/tests"; [ -z "$b" ] || grep -E '^(FAIL|ERR|browser)' "$W/browser"
echo "time: $(( $(date +%s) - s )) s, $([ $fail = 0 ] && echo ALL OK || echo FAILURES)"; rm -r "$W"; exit $fail
