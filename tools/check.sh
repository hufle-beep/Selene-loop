#!/bin/bash
# The full check before every push: syntax first, then rules, saves, pacing and project files, then the browser.
# The four quick test files run side by side, and after them the browser groups, four at once (0.84.0). Both halves at the same time would slow each other past their time limits.
# Usage: bash tools/check.sh [quick]   quick leaves out the browser; only the full check counts before a push.
# Needs Node 22, Playwright and Chrome or Chromium.
cd "$(dirname "$0")/.." || exit 1
for f in js/*.js sw.js tools/*.js tests/*.js; do node --check "$f" || { echo "SYNTAX ERROR: $f"; exit 1; }; done
W=$(mktemp -d); s=$(date +%s); fail=0; b=
node --test --test-concurrency=4 tests/*.test.js > "$W/tests" 2>&1 || fail=1
[ "$1" = quick ] || { b=1; timeout 1500 node tests/browser.js > "$W/browser" 2>&1 || fail=1; }
grep -E '^\s*not ok|^# (pass|fail|away)|error:' "$W/tests"; [ -z "$b" ] || grep -E '^(FAIL|HALT|AGAIN|BROKE|ERR|browser|TypeError|ReferenceError)|tests/browser\.js:[0-9]|waiting for' "$W/browser"   # a tap that times out: also what it waited for, and the line and column it stands at
echo "time: $(( $(date +%s) - s )) s, $([ $fail = 0 ] && echo ALL OK || echo FAILURES)"; rm -r "$W"; exit $fail
