---
name: commit
description: Use when the user asks to make a commit. Checks working tree changes, stages all changes, and commits them with a concise message based on the diff.
---

# Commit

1. Check changes with `git status --short` and `git diff`.
2. If there are no changes, report that and stop.
3. Stage everything with `git add -A`.
4. Read the staged diff with `git diff --cached`.
5. Commit all staged changes in one commit, using a concise one-line message that summarizes the diff:

   ```sh
   git commit -m "<summary>"
   ```

6. Report the result with `git log -1 --oneline`.
