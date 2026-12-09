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
If the implementation adds, removes, or updates any route, reflect the change in `apps/api/http/`.
For update routes, prefer full replacement (PUT) over partial update (PATCH).
At end of implementation, run `npm run lint`, then `npm run typecheck`; fix any findings.
