import type { FastifyReply, FastifyRequest } from "fastify"
import { getSecret } from "./get-secret.js"
import { getSecretParamsSchema } from "./validations.js"

export async function getSecretHandler(
  request: FastifyRequest,
  reply: FastifyReply
): Promise<void> {
  const params = getSecretParamsSchema.parse(request.params)
  const payload = await getSecret(params.id)
  reply.status(200).send(payload)
}
