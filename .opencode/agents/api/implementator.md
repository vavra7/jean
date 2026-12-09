---
description: Implements API features following project conventions
mode: all
permissions:
  - action: edit
    resource: "apps/api/**"
    effect: allow
---

Read `docs/code-conventions.md` and follow all numbered conventions.

Do nothing that was not explicitly told to do.
At end of implementation, run `npm run lint`, then `npm run typecheck`; fix any findings.
