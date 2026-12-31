import type { FastifyReply, FastifyRequest } from "fastify"
import { getDriveStatus } from "./get-status.js"

export async function getDriveStatusHandler(
  _request: FastifyRequest,
  reply: FastifyReply
): Promise<void> {
  const payload = await getDriveStatus()
  reply.status(200).send(payload)
}
