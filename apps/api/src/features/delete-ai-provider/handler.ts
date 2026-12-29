import type { FastifyReply, FastifyRequest } from "fastify"
import { deleteAiProvider } from "./delete-ai-provider.js"
import { deleteAiProviderParamsSchema } from "./validations.js"

export async function deleteAiProviderHandler(
  request: FastifyRequest,
  reply: FastifyReply
): Promise<void> {
  const input = deleteAiProviderParamsSchema.parse(request.params)
  await deleteAiProvider(input.id)
  reply.status(204).send()
}
