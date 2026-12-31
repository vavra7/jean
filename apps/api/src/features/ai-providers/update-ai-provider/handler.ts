import type { FastifyReply, FastifyRequest } from "fastify"
import { updateAiProvider } from "./update-ai-provider.js"
import {
  updateAiProviderBodySchema,
  updateAiProviderParamsSchema
} from "./validations.js"

export async function updateAiProviderHandler(
  request: FastifyRequest,
  reply: FastifyReply
): Promise<void> {
  const params = updateAiProviderParamsSchema.parse(request.params)
  const input = updateAiProviderBodySchema.parse(request.body)
  const payload = await updateAiProvider(params.id, input)
  reply.status(200).send(payload)
}
