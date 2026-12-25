#!/bin/bash
# The full check before every push: syntax first, then rules, saves, pacing and project files, then the browser. One after the other, so that none slows the other past its time limit.
# Usage: bash tools/check.sh [quick]   quick leaves out the browser; only the full check counts before a push.
# Needs Node 22, Playwright and Chrome or Chromium.
cd "$(dirname "$0")/.." || exit 1
for f in js/*.js sw.js tools/*.js tests/*.js; do node --check "$f" || { echo "SYNTAX ERROR: $f"; exit 1; }; done
W=$(mktemp -d); s=$(date +%s); fail=0; b=
node --test --test-concurrency=1 tests/*.test.js > "$W/tests" 2>&1 || fail=1
[ "$1" = quick ] || { b=1; timeout 900 node tests/browser.js > "$W/browser" 2>&1 || fail=1; }
grep -E '^\s*not ok|^# (pass|fail|away)|error:' "$W/tests"; [ -z "$b" ] || grep -E '^(FAIL|ERR|browser)|tests/browser\.js:[0-9]|waiting for' "$W/browser"   # a tap that times out: also what it waited for, and the line and column it stands at
echo "time: $(( $(date +%s) - s )) s, $([ $fail = 0 ] && echo ALL OK || echo FAILURES)"; rm -r "$W"; exit $fail
