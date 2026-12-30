# UI vertical slice architecture

1. All features (pages/screens) live in the `routes/` folder, one subfolder per page/route (e.g. `patient-list`, `patient-detail`, `book-appointment`). Folders are organization only; the route table is defined in code (`router.tsx`).
2. Each route folder is self-contained: it holds the page component and only the supporting files it needs (hooks, types, api; may colocate tests). Adding a page = adding a folder; deleting = deleting the folder.

```text
src/
├── routes/
│   ├── patient-list/
│   │   ├── patient-list.tsx
│   │   ├── hooks.ts
│   │   ├── api.ts
│   │   └── types.ts
│   ├── patient-detail/
│   │   ├── patient-detail.tsx
│   │   └── hooks.ts
│   └── book-appointment/
│       ├── book-appointment.tsx
│       └── api.ts
├── shared/
│   ├── components/
│   │   ├── button.tsx
│   │   └── modal.tsx
│   ├── hooks/
│   │   └── use-auth.ts
│   └── lib/
│       └── api-client.ts
├── router.tsx
├── app.tsx
└── main.tsx
```

3. Route folders never nest; URLs may nest.
4. Pages import from `shared/` only. Never from sibling routes; duplicate types rather than cross-import. Enforce with lint/module boundaries.
5. Extract to `shared/` only components/utilities that must change in sync across routes; similar-but-independent UI stays duplicated. Keep `shared/` small.
6. Routes communicate only via `shared/` infrastructure: events, global store, or orchestrator hooks.
7. `main.tsx` — runtime boundary; `app.tsx` — UI composition boundary.