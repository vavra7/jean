import type { FastifyReply, FastifyRequest } from "fastify"
import type { IngestionService } from "./ingestion.service.js"

export class IngestionController {
  private readonly ingestionService: IngestionService

  constructor({ ingestionService }: { ingestionService: IngestionService }) {
    this.ingestionService = ingestionService
  }

  public async ingest(
    request: FastifyRequest,
    reply: FastifyReply
  ): Promise<unknown> {
    if (!request.isMultipart()) {
      return reply.code(400).send({ error: "Expected multipart/form-data" })
    }
    const file = await request.file()
    if (!file?.filename) {
      return reply.code(400).send({ error: "Expected file" })
    }
    const buffer = await file.toBuffer()
    const ingestion = await this.ingestionService.ingest({
      filename: file.filename,
      buffer
    })
    return reply.code(201).send(ingestion)
  }
}
