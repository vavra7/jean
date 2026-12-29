import type { FastifyReply, FastifyRequest } from "fastify"
import { createAiProvider } from "./create-ai-provider.js"
import { createAiProviderSchema } from "./validations.js"

export async function createAiProviderHandler(
  request: FastifyRequest,
  reply: FastifyReply
): Promise<void> {
  const input = createAiProviderSchema.parse(request.body)
  const payload = await createAiProvider(input)
  reply.status(201).send(payload)
}
