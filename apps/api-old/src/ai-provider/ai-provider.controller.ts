import type { FastifyReply, FastifyRequest } from "fastify"
import type { AiProviderService } from "./ai-provider.service.js"
import type {
  AiProviderCreateDto,
  AiProviderParams,
  AiProviderUpdateDto
} from "./ai-provider.types.js"

export class AiProviderController {
  private readonly aiProviderService: AiProviderService

  constructor({ aiProviderService }: { aiProviderService: AiProviderService }) {
    this.aiProviderService = aiProviderService
  }

  public async create(
    request: FastifyRequest<{ Body: AiProviderCreateDto }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const provider = await this.aiProviderService.create(request.body)
    return reply.code(201).send(provider)
  }

  public async findAll(
    _request: FastifyRequest,
    reply: FastifyReply
  ): Promise<unknown> {
    const providers = await this.aiProviderService.findAll()
    return reply.code(200).send(providers)
  }

  public async findById(
    request: FastifyRequest<{ Params: AiProviderParams }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const provider = await this.aiProviderService.findById(request.params.id)
    if (!provider) {
      return reply
        .code(404)
        .send({ error: `AiProvider with id ${request.params.id} not found` })
    }
    return reply.code(200).send(provider)
  }

  public async updateById(
    request: FastifyRequest<{
      Params: AiProviderParams
      Body: AiProviderUpdateDto
    }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const provider = await this.aiProviderService.updateById(
      request.params.id,
      request.body
    )
    if (!provider) {
      return reply
        .code(404)
        .send({ error: `AiProvider with id ${request.params.id} not found` })
    }
    return reply.code(200).send(provider)
  }

  public async deleteById(
    request: FastifyRequest<{ Params: AiProviderParams }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const provider = await this.aiProviderService.deleteById(request.params.id)
    if (!provider) {
      return reply
        .code(404)
        .send({ error: `AiProvider with id ${request.params.id} not found` })
    }
    return reply.code(204).send()
  }

  public async ping(
    request: FastifyRequest<{ Params: AiProviderParams }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const result = await this.aiProviderService.ping(request.params.id)
    if (!result) {
      return reply
        .code(404)
        .send({ error: `AiProvider with id ${request.params.id} not found` })
    }
    return reply.code(200).send(result)
  }
}
