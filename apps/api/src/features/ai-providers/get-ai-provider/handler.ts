import type { FastifyReply, FastifyRequest } from "fastify"
import { getAiProvider } from "./get-ai-provider.js"
import { getAiProviderParamsSchema } from "./validations.js"

export async function getAiProviderHandler(
  request: FastifyRequest,
  reply: FastifyReply
): Promise<void> {
  const params = getAiProviderParamsSchema.parse(request.params)
  const payload = await getAiProvider(params.id)
  reply.status(200).send(payload)
}
