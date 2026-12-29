# Code conventions

- Do not add default values for env vars or user inputs (HTTP). Missing values must fail explicitly.
- Prefer async/await over .then().catch().
- Prefix unused parameters with `_` (e.g. `_param`).
- Do not create unnecessary abstractions for trivial one-off values; inline them.
- Build handlers with this signature; await the result into a variable, then send via chained `reply`:

```ts
async function useCaseHandler(
  request: FastifyRequest,
  reply: FastifyReply
): Promise<void> {
  const payload = await useCase();
  reply.status(200).send(payload);
}
```

- Export types from `types.ts`, including types derived from other modules (e.g. inferred from schemas); the module owning the source must not export them.