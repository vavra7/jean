# UI code conventions

1. Build UI exclusively from shadcn/ui components; do not hand-roll equivalent primitives.
2. Installed shadcn components live in `src/shared/components` and are imported via `@/shared/components/<name>`.
3. Routes that call external endpoints keep those calls in `api.ts` — pure typed functions.
4. Route-specific types live in `types.ts`.
