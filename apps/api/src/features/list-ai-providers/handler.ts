import type { FastifyReply, FastifyRequest } from "fastify"
import { listAiProviders } from "./list-ai-providers.js"

export async function listAiProvidersHandler(
  _request: FastifyRequest,
  reply: FastifyReply
): Promise<void> {
  const payload = await listAiProviders()
  reply.status(200).send(payload)
}
