# Code Conventions

1. No comments.
2. No blank lines or spaces inside any function body.
3. Top-level/module functions: standalone named `function name() {}` declarations only, never arrows; `() => {}` only as inner callbacks.
4. File names kebab-case. If file has a role, append after dot: `<name>.<role>.ts` (e.g. `tech-news.controller.ts`); role suffix optional — never force it.
5. Folder names kebab-case.
6. Never export individual functions.
7. Export at file bottom as a single domain object; define nothing directly inside it — reference names or `...name` spread only.
8. Main variable/function names must not repeat role already conveyed by context or file (e.g. `const env = ...; export const configSchema = { env }`, not `envSchema`).
