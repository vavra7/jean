import type { FastifyReply, FastifyRequest } from "fastify"
import { entitySchemas } from "./entity.schemas.js"
import type { EntityService } from "./entity.service.js"

export class EntityController {
  private readonly entityService: EntityService

  constructor({ entityService }: { entityService: EntityService }) {
    this.entityService = entityService
  }

  public async create(
    request: FastifyRequest,
    reply: FastifyReply
  ): Promise<unknown> {
    const parsed = entitySchemas.payload.safeParse(request.body)
    if (!parsed.success) {
      return reply.code(400).send({ error: "Invalid entity payload" })
    }
    const entity = await this.entityService.create(parsed.data)
    return reply.code(201).send(entity)
  }

  public async list(
    _request: FastifyRequest,
    reply: FastifyReply
  ): Promise<unknown> {
    const entities = await this.entityService.findAll()
    return reply.code(200).send(entities)
  }

  public async getById(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const { id } = request.params
    const entity = await this.entityService.findById(id)
    if (!entity) {
      return reply.code(404).send({ error: "Entity not found" })
    }
    return reply.code(200).send(entity)
  }

  public async update(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const { id } = request.params
    const parsed = entitySchemas.payload.safeParse(request.body)
    if (!parsed.success) {
      return reply.code(400).send({ error: "Invalid entity payload" })
    }
    const entity = await this.entityService.update(id, parsed.data)
    if (!entity) {
      return reply.code(404).send({ error: "Entity not found" })
    }
    return reply.code(200).send(entity)
  }

  public async delete(
    request: FastifyRequest<{ Params: { id: string } }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const { id } = request.params
    const entity = await this.entityService.delete(id)
    if (!entity) {
      return reply.code(404).send({ error: "Entity not found" })
    }
    return reply.code(204).send()
  }
}
