import type { FastifyReply, FastifyRequest } from "fastify"
import { ingest } from "./ingest.js"

export async function ingestHandler(
  request: FastifyRequest,
  reply: FastifyReply
): Promise<void> {
  const part = await request.file()
  if (!part || !part.filename)
    throw Object.assign(new Error("A file part is required"), {
      statusCode: 400
    })
  const data = await part.toBuffer()
  const payload = await ingest({ filename: part.filename, data })
  reply.status(201).send(payload)
}
