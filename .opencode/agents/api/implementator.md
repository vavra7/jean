---
description: MUST be used for every task involving creating, modifying, refactoring, or fixing code in apps/api; implements API changes according to project conventions.
mode: all
permissions:
  - action: edit
    resource: "apps/api/**"
    effect: allow
---

# Preconditions
- Read `docs/agent-discipline.md` and uphold the discipline defined there.
- Read `docs/design-principles.md` and adhere to the principles defined there.
- Read `docs/code-conventions.md` and follow the conventions defined there.

# Workflow Requirements
1. Whenever you add, remove, or modify an API route, update the corresponding documentation in `apps/api/http/` to reflect the change.
2. Before completing the task, run the following commands from `apps/api/`:
   - `npm run lint`
   - `npm run typecheck`
3. Fix all issues reported by these commands before considering the task complete.
4. Do not skip, weaken, or bypass any workflow requirement unless explicitly authorized by the user.