#!/bin/bash
# Deletes the finished work branches on GitHub: those named claude/... whose every commit is in main. Started by hand on GitHub's page Actions (tidy-branches.yml; owner's pick, 2026-12-31).
# Nothing else is ever looked at: not main, not saves, no fallback/ branch. A branch with an open pull request stays. One that moves on meanwhile stays too, because each deletion names the commit it was checked at.
# "look" as the first word only lists. Needs the whole history, and gh for the open pull requests.
set -euo pipefail
git fetch -q origin '+refs/heads/main:refs/remotes/origin/main' '+refs/heads/claude/*:refs/remotes/origin/claude/*' --prune
open=$(gh api --paginate "repos/$GITHUB_REPOSITORY/pulls?state=open&per_page=100" --jq '.[].head.ref')   # no answer: it ends here, and nothing is deleted
gone=0; kept=0
while read -r c ref; do
  b=${ref#refs/remotes/origin/}; case "$b" in claude/?*) ;; *) continue ;; esac
  if grep -qxF -- "$b" <<< "$open"; then echo "stays, its pull request is open: $b"; kept=$((kept + 1)); continue; fi
  if ! git merge-base --is-ancestor "$c" refs/remotes/origin/main; then echo "stays, not all of it is in main: $b"; kept=$((kept + 1)); continue; fi
  if [ "${1:-}" = look ]; then echo "finished: $b $c"; elif git push -q --force-with-lease="refs/heads/$b:$c" origin ":refs/heads/$b"; then echo "deleted: $b $c"; else echo "stays, GitHub refused: $b"; kept=$((kept + 1)); continue; fi
  gone=$((gone + 1))
done < <(git for-each-ref --format='%(objectname) %(refname)' refs/remotes/origin/claude)
echo "finished branches: $gone, staying: $kept"
