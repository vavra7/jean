import type { FastifyReply, FastifyRequest } from "fastify"
import type { EntityService } from "./entity.service.js"
import type {
  EntityCreateDto,
  EntityIdParams,
  EntityUpdateDto
} from "./entity.types.js"

export class EntityController {
  private readonly entityService: EntityService

  constructor({ entityService }: { entityService: EntityService }) {
    this.entityService = entityService
  }

  public async create(
    request: FastifyRequest<{ Body: EntityCreateDto }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const entity = await this.entityService.create(request.body)
    return reply.code(201).send(entity)
  }

  public async findAll(
    _request: FastifyRequest,
    reply: FastifyReply
  ): Promise<unknown> {
    const entities = await this.entityService.findAll()
    return reply.code(200).send(entities)
  }

  public async findById(
    request: FastifyRequest<{ Params: EntityIdParams }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const entity = await this.entityService.findById(request.params.id)
    if (!entity) {
      return reply
        .code(404)
        .send({ error: `Entity with id ${request.params.id} not found` })
    }
    return reply.code(200).send(entity)
  }

  public async updateById(
    request: FastifyRequest<{ Params: EntityIdParams; Body: EntityUpdateDto }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const entity = await this.entityService.updateById(
      request.params.id,
      request.body
    )
    if (!entity) {
      return reply
        .code(404)
        .send({ error: `Entity with id ${request.params.id} not found` })
    }
    return reply.code(200).send(entity)
  }

  public async deleteById(
    request: FastifyRequest<{ Params: EntityIdParams }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const entity = await this.entityService.deleteById(request.params.id)
    if (!entity) {
      return reply
        .code(404)
        .send({ error: `Entity with id ${request.params.id} not found` })
    }
    return reply.code(204).send()
  }
}
