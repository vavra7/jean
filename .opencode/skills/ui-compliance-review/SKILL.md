---
name: ui-compliance-review
description: Review changed code in apps/ui for compliance with the UI architecture and code convention docs.
disable-model-invocation: false
metadata:
  opencode/autoinvoke: false
---

# UI Compliance Review

Assess only the changed code in `apps/ui` against the rules loaded in Preconditions. Nothing else is assessed.

## Preconditions
1. Read `docs/ui-architecture.md`.
2. Read `docs/common-code-conventions.md`.
3. Read `docs/ui-code-conventions.md`.

## Procedure
1. Collect all changed code: `git diff -- apps/ui` for tracked changes, plus read in full every file marked `??` by `git status --short -uall -- apps/ui`.
2. Assess each changed line only against the rules in the precondition docs.
3. Return a single table of violations, sorted from most severe to least severe, with columns:
   - `#` — row number
   - `Location` — where the violation was found (file and line/symbol from the diff)
   - `Finding` — what was found
   - `Rule source` — doc file the violated rule comes from
   - `Rule #` — number of the violated rule in that doc
   - `Rule` — extremely concise description of the violated rule