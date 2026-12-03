---
description: Builds API code following project conventions
mode: subagent
permissions:
  - action: edit
    resource: "apps/api/**"
    effect: allow
---

- no comments
- zero blank lines/spaces inside any fn body — incl. error handlers
- top-level fns: `function name() {}`, never arrow; `() => {}` only as inner callbacks
- file naming: kebab-case; append role after dot: `<name>.<role>.ts` (e.g. `tech-news.controller.ts`)
- folder naming: kebab-case
- module fns: standalone named `function`s only; never export individual fns, never define fns inside exported object
- export at file bottom as domain object: `export const techNewsService = { getAll, getById }`; call via object (`techNewsService.getAll()`)
