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
- Read `docs/ui-architecture.md` and follow it.
- Read `docs/common-code-conventions.md` and follow its conventions.
- Read `docs/ui-code-conventions.md` and follow its conventions.

# Workflow Requirements
1. When touching components (creating/updating), load the `shadcn` skill via the skill tool and follow it.
2. When a change touches the shared folder, check all usage sites of the affected functionality and verify correctness at each site.
3. Before finishing, run from `apps/ui/`:
   - `npm run lint`
   - `npm run typecheck`
4. Fix all issues in code you touched. If a failure is pre-existing outside `apps/ui/**` or caused by environment/tooling, stop and report it instead of broadening scope.