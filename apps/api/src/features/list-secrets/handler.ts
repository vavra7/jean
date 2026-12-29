import type { FastifyReply, FastifyRequest } from "fastify"
import { listSecrets } from "./list-secrets.js"

export async function listSecretsHandler(
  _request: FastifyRequest,
  reply: FastifyReply
): Promise<void> {
  const payload = await listSecrets()
  reply.status(200).send(payload)
}
