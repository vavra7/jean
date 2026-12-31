import type { FastifyReply, FastifyRequest } from "fastify"
import { updateSecret } from "./update-secret.js"
import {
  updateSecretBodySchema,
  updateSecretParamsSchema
} from "./validations.js"

export async function updateSecretHandler(
  request: FastifyRequest,
  reply: FastifyReply
): Promise<void> {
  const params = updateSecretParamsSchema.parse(request.params)
  const input = updateSecretBodySchema.parse(request.body)
  const payload = await updateSecret(params.id, input)
  reply.status(200).send(payload)
}
