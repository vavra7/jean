import type { FastifyReply, FastifyRequest } from "fastify"
import type { EmbeddingService } from "./embedding.service.js"
import type { EmbeddingSearchBody } from "./embedding.types.js"

export class EmbeddingController {
  private readonly embeddingService: EmbeddingService

  constructor({ embeddingService }: { embeddingService: EmbeddingService }) {
    this.embeddingService = embeddingService
  }

  public async search(
    request: FastifyRequest<{ Body: EmbeddingSearchBody }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const matches = await this.embeddingService.search(request.body)
    return reply.code(200).send(matches)
  }
}
