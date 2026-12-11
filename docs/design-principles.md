# Design principles

1. Prefer the simplest solution with the fewest concepts.
2. Never create an abstraction for a single use.
3. For update routes, prefer full replacement (PUT) over partial update (PATCH).
4. For all mutating routes, send full object with all keys present; represent empty values explicitly (name: string | null), never by omission/optional key (name?: string | null | undefined). Avoid default values.