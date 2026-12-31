import type { FastifyReply, FastifyRequest } from "fastify"
import { getAuthUrl } from "./get-auth-url.js"

export async function getAuthUrlHandler(
  _request: FastifyRequest,
  reply: FastifyReply
): Promise<void> {
  const payload = await getAuthUrl()
  reply.status(200).send(payload)
}
