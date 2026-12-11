import type { FastifyReply, FastifyRequest } from "fastify"
import type { EntityService } from "./entity.service.js"
import type { EntityCreateDto } from "./entity.types.js"

type EntityParams = { id: string }
type CreateRequest = FastifyRequest<{ Body: EntityCreateDto }>
type IdRequest = FastifyRequest<{ Params: EntityParams }>
type UpdateRequest = FastifyRequest<{
  Params: EntityParams
  Body: EntityCreateDto
}>

export class EntityController {
  private readonly entityService: EntityService

  constructor({ entityService }: { entityService: EntityService }) {
    this.entityService = entityService
  }

  public async create(
    request: CreateRequest,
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
    request: IdRequest,
    reply: FastifyReply
  ): Promise<unknown> {
    const entity = await this.entityService.findById(request.params.id)
    if (!entity) {
      return reply.code(404).send({ error: "Entity not found" })
    }
    return reply.code(200).send(entity)
  }

  public async updateById(
    request: UpdateRequest,
    reply: FastifyReply
  ): Promise<unknown> {
    const entity = await this.entityService.updateById(
      request.params.id,
      request.body
    )
    if (!entity) {
      return reply.code(404).send({ error: "Entity not found" })
    }
    return reply.code(200).send(entity)
  }

  public async deleteById(
    request: IdRequest,
    reply: FastifyReply
  ): Promise<unknown> {
    const entity = await this.entityService.deleteById(request.params.id)
    if (!entity) {
      return reply.code(404).send({ error: "Entity not found" })
    }
    return reply.code(204).send()
  }
}
