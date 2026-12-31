# Common code conventions

1. Do not use default values for env vars.
2. Prefer async/await over .then().catch().
3. Prefix unused parameters with `_` (e.g. `_param`).
4. Name files in kebab-case (e.g. `some-file.ts`).
5. Do not create unnecessary abstractions for trivial one-off values within a file; inline them.
6. Order CRUD operations, requests, and methods in a file by CRUD sequence: create, read, update, delete.
7. Do not use type assertions (`as`).
