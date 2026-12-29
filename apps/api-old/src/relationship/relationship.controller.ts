import type { FastifyReply, FastifyRequest } from "fastify"
import type { RelationshipService } from "./relationship.service.js"
import type {
  RelationshipCreateDto,
  RelationshipIdParams,
  RelationshipUpdateDto
} from "./relationship.types.js"

export class RelationshipController {
  private readonly relationshipService: RelationshipService

  constructor({
    relationshipService
  }: {
    relationshipService: RelationshipService
  }) {
    this.relationshipService = relationshipService
  }

  public async create(
    request: FastifyRequest<{ Body: RelationshipCreateDto }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const relationship = await this.relationshipService.create(request.body)
    return reply.code(201).send(relationship)
  }

  public async findAll(
    _request: FastifyRequest,
    reply: FastifyReply
  ): Promise<unknown> {
    const relationships = await this.relationshipService.findAll()
    return reply.code(200).send(relationships)
  }

  public async findById(
    request: FastifyRequest<{ Params: RelationshipIdParams }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const relationship = await this.relationshipService.findById(
      request.params.id
    )
    if (!relationship) {
      return reply.code(404).send({
        error: `Relationship with id ${request.params.id} not found`
      })
    }
    return reply.code(200).send(relationship)
  }

  public async updateById(
    request: FastifyRequest<{
      Params: RelationshipIdParams
      Body: RelationshipUpdateDto
    }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const relationship = await this.relationshipService.updateById(
      request.params.id,
      request.body
    )
    if (!relationship) {
      return reply.code(404).send({
        error: `Relationship with id ${request.params.id} not found`
      })
    }
    return reply.code(200).send(relationship)
  }

  public async deleteById(
    request: FastifyRequest<{ Params: RelationshipIdParams }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const relationship = await this.relationshipService.deleteById(
      request.params.id
    )
    if (!relationship) {
      return reply.code(404).send({
        error: `Relationship with id ${request.params.id} not found`
      })
    }
    return reply.code(204).send()
  }
}
