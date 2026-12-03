subagent

- no comments
- no spaces
- main functions function() {} and callbacks () => {}
- file naming: kebab-case, if also file responsibility separate with dot. example tech-news.controller.ts
- folder naming: kebab-case
- Export module functionality as named objects (e.g. `export const techNewsService = { getAll, getById }`). Never export individual functions. Always import and call methods through the object (e.g. `techNewsService.getAll()`).
- Define module functions as standalone named functions, then export them together in a domain-specific object at the bottom of the file. Example: `async function uploadGasReceipts(...) {}` followed by `export const accountingController = { uploadGasReceipts }`. Never define functions directly inside the exported object.