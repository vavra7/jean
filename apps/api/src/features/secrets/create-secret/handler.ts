import type { FastifyReply, FastifyRequest } from "fastify"
import { createSecret } from "./create-secret.js"
import { createSecretSchema } from "./validations.js"

export async function createSecretHandler(
  request: FastifyRequest,
  reply: FastifyReply
): Promise<void> {
  const input = createSecretSchema.parse(request.body)
  const payload = await createSecret(input)
  reply.status(201).send(payload)
}
