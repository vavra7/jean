# API code conventions

1. Update routes use PUT, not PATCH; they require the whole object.
2. Inbound HTTP payloads/parameters: optional fields never accept `undefined`, only `null`; never set default values in validators.
3. Build handlers with this signature; await the result into a variable, then send via chained `reply`:

```ts
async function useCaseHandler(
  request: FastifyRequest,
  reply: FastifyReply
): Promise<void> {
  const payload = await useCase();
  reply.status(200).send(payload);
}
```

4. Within a feature, export types from the feature's `types.ts`, including types derived from other modules (e.g. inferred from schemas); the module owning the source must not export them.
5. Create the framework instance in the application entry module and perform all middleware and route registration there; keep middleware implementations outside the entry module, exported without taking or exporting the instance.
