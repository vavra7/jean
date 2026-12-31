# UI code conventions

1. Build UI exclusively from shadcn/ui components; do not hand-roll equivalent primitives.
2. Installed shadcn components live in `src/shared/components` and are imported via `@/shared/components/<name>`.
3. Routes that call external endpoints keep those calls in `api.ts` — one atomic, typed function per endpoint that returns the endpoint's response as-is; no transformation, filtering, or derived data.
4. Named route-specific types live in `types.ts`. Anonymous inline annotations used at a single use-site may stay where written.
