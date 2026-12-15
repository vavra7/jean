# Code conventions

1. Never add comments unless they follow an already established convention or code example.
2. No blank lines or spaces inside any function or method body.
3. File names kebab-case. If file has a role, append after dot: `<name>.<role>.ts` (e.g. `tech-news.controller.ts`); role suffix optional — never force it.
4. Folder names kebab-case.
5. Exactly one blank line after the import block, between top-level declarations (classes, functions, constants, types), and between methods and distinct property sections; none at file start or between consecutive imports; never multiple consecutive blank lines.
6. When defining routes, order CRUD handlers as: Create, Read, Update, Delete.
7. Method and function names start with a verb, not a noun (e.g. `fetch`, `getUser`).
8. Name types by role:
   - Domain object: base name, no suffix (e.g. `Entity`, `EntityDoc`).
   - Response DTO: unsuffixed `<Name>Dto` — the plain DTO name is reserved for the response.
   - Request DTO: suffix by operation or role (`Create`, `Update`, `Body`); never reuse the response's plain name.
   - Route params: `<Name>Params`.
9. Name the service method the same as the controller method that calls it.