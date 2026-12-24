# Design principles

1. Prefer the simplest solution with the fewest concepts.
2. Never create an abstraction for one or two uses. Never create thin wrappers: a method adding no logic beyond a null guard and one delegated call is inlined at each call site, not extracted.
3. For update routes, prefer full replacement (PUT) over partial update (PATCH).
4. For all mutating routes, send full object with all keys present; represent empty values explicitly (name: string | null), never by omission/optional key (name?: string | null | undefined). Avoid default values.
5. Return semantically correct status codes with empty payloads; never fake success via 200 {success: true} — use 204.
6. Service returns the final DTO; controller sends it as-is, no further mutation.
7. Rely on framework-level exception handling; do not use try/catch unless intentionally preventing an error from propagating.
8. Service methods called by controllers take and return DTOs, never domain objects — all operations; primitives (boolean, string, number) are fine as-is. Domain↔DTO mapping happens inside the service (e.g. `update(id, data: XUpdateDto): Promise<XDto>`, not `update(id, data: XUpdate): Promise<X>`).