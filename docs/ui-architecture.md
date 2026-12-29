# Vertical slice architecture (UI)

1. All features (pages/screens) live in the `routes/` folder, one subfolder per page/route (e.g. `patient-list`, `patient-detail`, `book-appointment`). Folders are organization only; the route table is defined in code (`router.tsx`).
2. Each route folder is self-contained: page component, hook (owns API calls), types; may colocate tests. Adding a page = adding a folder; deleting = deleting the folder.

```text
src/
├── routes/
│   ├── patient-list/
│   │   ├── patient-list.tsx
│   │   ├── use-patient-list.ts
│   │   └── types.ts
│   ├── patient-detail/
│   │   ├── patient-detail.tsx
│   │   └── use-patient-detail.ts
│   └── book-appointment/
│       ├── book-appointment.tsx
│       └── use-book-appointment.ts
├── shared/
│   ├── components/
│   │   ├── button.tsx
│   │   └── modal.tsx
│   ├── hooks/
│   │   └── use-auth.ts
│   └── lib/
│       └── api-client.ts
├── router.tsx
└── app.tsx
```

3. Split page components from logic. Components: render state → delegate to hook, a few lines, presentation only. Hooks: typed state/behavior, unit-testable without rendering.
4. Wire pages flat and explicitly in `router.tsx` (`createBrowserRouter([{ path, element }])`) — one entry per route, folder structure never determines URLs.
5. Cross-cutting concerns (auth, error handling, theming) live in providers/layout. Routes throw; error boundaries translate. Cross-cutting UI logic (session, global state) lives in `shared/` and is consumed via hooks.
6. Routes import from `shared/` only. Enforce with lint/module boundaries.
7. Extract to `shared/` only components/utilities that must change in sync across routes; similar-but-independent UI stays duplicated. Keep `shared/` small.
8. Data access clients live in `shared/`; each route's hook owns its API calls. Multi-step flows stay in the owning hook; a flow spanning multiple routes signals a new route.
9. Routes communicate only via `shared/` infrastructure: events, global store, or orchestrator hooks.