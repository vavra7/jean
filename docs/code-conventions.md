# Code conventions

1. File names kebab-case. If file has a role, append after dot: `<name>.<role>.ts` (e.g. `tech-news.controller.ts`); role suffix optional — never force it.
2. Folder names kebab-case.
3. Exactly one blank line after the import block, between top-level declarations (classes, functions, constants, types), and between methods and distinct property sections; none at file start or between consecutive imports; never multiple consecutive blank lines.
4. Never add comments unless they follow an already established convention or code example.
5. Method and function names start with a verb, not a noun (e.g. `fetch`, `getUser`).
6. Name types by role:
   - Domain object: base name, no suffix (e.g. `Entity`, `EntityDoc`).
   - Response DTO: unsuffixed `<Name>Dto` — the plain DTO name is reserved for the response.
   - Request DTO: suffix by operation or role (`Create`, `Update`, `Body`); never reuse the response's plain name.
   - Route params: `<Name>Params`.
7. Name the service method the same as the controller method that calls it.
8. Internal non-private service methods — not called by a controller — are annotated `/** @internal */`; prefer domain objects over DTOs for return values and parameters.
9. Order CRUD methods as: Create, Read, Update, Delete — wherever defined, not only route handlers. In services: controller-called CRUD methods first, then `/** @internal */` methods.
10. Never repeat the receiver/module name in a method name; the call site already conveys it. `whateverService.createWhatever()` → `whateverService.create()`.
11. Name variables after type/domain name. `const fooBar = await this.fooBarRepository.findById(id)`, not `const bar = ...`.