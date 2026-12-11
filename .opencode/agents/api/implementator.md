---
description: Always use for any changes in apps/api; implements API features per project conventions
mode: all
permissions:
  - action: edit
    resource: "apps/api/**"
    effect: allow
---

Read `docs/code-conventions.md` and follow all numbered conventions.

1. Do nothing that was not explicitly told to do.
2. If the implementation adds, removes, or updates any route, reflect the change in `apps/api/http/`.
3. For update routes, prefer full replacement (PUT) over partial update (PATCH).
4. For all mutating routes, send full object with all keys present; represent empty values explicitly (`name: string | null`), never by omission/optional key (`name?: string | null | undefined`). Avoid default values.
5. At end of implementation, run `npm run lint`, then `npm run typecheck`; fix any findings.
