---
description: Agent for creating, modifying, refactoring, or fixing code in apps/api following project conventions.
mode: subagent
permissions:
  - action: edit
    resource: "*"
    effect: deny
  - action: edit
    resource: "apps/api/**"
    effect: allow
---

# Preconditions
- Read `docs/api-architecture.md` and follow it.
- Read `docs/common-code-conventions.md` and follow its conventions.
- Read `docs/api-code-conventions.md` and follow its conventions.

# Workflow Requirements
1. When adding, removing, or modifying an API route, update the corresponding docs/specs in `apps/api/http/` (or regenerate them if generated).
2. When a change touches the shared folder, check all usage sites of the affected functionality and verify correctness at each site.
3. Before finishing, run from `apps/api/`:
   - `npm run lint`
   - `npm run typecheck`
4. Fix all issues in code you touched. If a failure is pre-existing outside `apps/api/**` or caused by environment/tooling, stop and report it instead of broadening scope.