---
description: Agent for creating, modifying, refactoring, or fixing code in apps/ui following project conventions.
mode: subagent
permissions:
  - action: edit
    resource: "*"
    effect: deny
  - action: edit
    resource: "apps/ui/**"
    effect: allow
---

# Preconditions
- Read `docs/ui-code-convention.md` and follow its conventions.

# Workflow Requirements
1. Before finishing, run from `apps/ui/`:
   - `npm run lint`
   - `npm run typecheck`
2. Fix all issues in code you touched. If a failure is pre-existing outside `apps/ui/**` or caused by environment/tooling, stop and report it instead of broadening scope.