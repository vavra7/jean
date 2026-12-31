import type { FastifyReply, FastifyRequest } from "fastify"
import { handleCallback } from "./handle-callback.js"
import { handleCallbackSchema } from "./validations.js"

export async function handleCallbackHandler(
  request: FastifyRequest,
  reply: FastifyReply
): Promise<void> {
  const input = handleCallbackSchema.parse(request.body)
  await handleCallback(input)
  reply.status(204).send()
}
