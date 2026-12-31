# API vertical slice architecture

1. All features (use cases) live in the `features/` folder, grouped one subfolder per domain; each domain contains one subfolder per feature (e.g. `orders/create-order`, `orders/cancel-order`).
2. Each slice folder is self-contained: it holds the handler, the use case file, and the supporting files it needs (validation, types; may colocate tests). Adding a feature = adding a folder inside its domain (create domain if new); deleting = removing the folder.

```text
src/
├── features/
│   └── orders/
│       ├── create-order/
│       │   ├── handler.ts
│       │   ├── create-order.ts      # use case (business logic)
│       │   ├── validations.ts
│       │   ├── types.ts
│       │   └── create-order.test.ts
│       └── cancel-order/
│           ├── handler.ts
│           ├── cancel-order.ts
│           ├── validations.ts
│           └── cancel-order.test.ts
└── shared/
    ├── db.ts
    └── errors.ts
```
3. Split handler from use case. Handler: parse input → execute → respond, a few lines, transport types only. Use case: pure typed input/output, unit-testable without the framework.
4. Wire routes to handlers directly in the composition root — flat and explicit.
5. Cross-cutting concerns (auth, logging, error handling) live in middleware. Slices throw; middleware translates. Cross-cutting business logic (audit, events) lives in `shared/` and is called explicitly.
6. Slices import from `shared/` only. Enforce with lint/module boundaries.
7. Extract to `shared/` only logic that must change in sync across slices; similar-but-independent logic stays duplicated. Keep `shared/` small.
8. Data access clients live in `shared/`; each slice owns its own queries. Transactions stay in the orchestrating slice; a transaction spanning multiple use cases signals a new slice.
9. Slices communicate only via `shared/` infrastructure: domain events or orchestrator functions.