import type { FastifyReply, FastifyRequest } from "fastify"
import { deleteSecret } from "./delete-secret.js"
import { deleteSecretParamsSchema } from "./validations.js"

export async function deleteSecretHandler(
  request: FastifyRequest,
  reply: FastifyReply
): Promise<void> {
  const input = deleteSecretParamsSchema.parse(request.params)
  await deleteSecret(input.id)
  reply.status(204).send()
}
