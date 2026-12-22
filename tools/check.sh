#!/bin/bash
# The full check before every push: syntax first, then rules, saves, pacing and the browser at the same time.
# Usage: bash tools/check.sh   (needs Node 22, Playwright and Chrome or Chromium)
cd "$(dirname "$0")/.." || exit 1
node -e "const h=require('fs').readFileSync('index.html','utf8');[...h.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].forEach(m=>new Function(m[1]))" || { echo "SYNTAX ERROR"; exit 1; }
W=$(mktemp -d); s=$(date +%s); fail=0
node --test tests/*.test.js > "$W/tests" 2>&1 & a=$!
timeout 300 node tests/browser.js > "$W/browser" 2>&1 & b=$!
wait $a || fail=1; wait $b || fail=1
grep -E '^\s*not ok|^# (pass|fail|week)|error:' "$W/tests"; grep -E '^(FAIL|ERR|browser)' "$W/browser"
echo "time: $(( $(date +%s) - s )) s, $([ $fail = 0 ] && echo ALL OK || echo FAILURES)"; rm -r "$W"; exit $fail
