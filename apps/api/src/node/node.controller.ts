import type { FastifyReply, FastifyRequest } from "fastify"
import type { NodeService } from "./node.service.js"
import type {
  NodeCreateDto,
  NodeIdParams,
  NodeUpdateDto
} from "./node.types.js"

export class NodeController {
  private readonly nodeService: NodeService

  constructor({ nodeService }: { nodeService: NodeService }) {
    this.nodeService = nodeService
  }

  public async create(
    request: FastifyRequest<{ Body: NodeCreateDto }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const node = await this.nodeService.create(request.body)
    return reply.code(201).send(node)
  }

  public async findAll(
    _request: FastifyRequest,
    reply: FastifyReply
  ): Promise<unknown> {
    const nodes = await this.nodeService.findAll()
    return reply.code(200).send(nodes)
  }

  public async findById(
    request: FastifyRequest<{ Params: NodeIdParams }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const node = await this.nodeService.findById(request.params.id)
    if (!node) {
      return reply
        .code(404)
        .send({ error: `Node with id ${request.params.id} not found` })
    }
    return reply.code(200).send(node)
  }

  public async updateById(
    request: FastifyRequest<{ Params: NodeIdParams; Body: NodeUpdateDto }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const node = await this.nodeService.updateById(
      request.params.id,
      request.body
    )
    if (!node) {
      return reply
        .code(404)
        .send({ error: `Node with id ${request.params.id} not found` })
    }
    return reply.code(200).send(node)
  }

  public async deleteById(
    request: FastifyRequest<{ Params: NodeIdParams }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const node = await this.nodeService.deleteById(request.params.id)
    if (!node) {
      return reply
        .code(404)
        .send({ error: `Node with id ${request.params.id} not found` })
    }
    return reply.code(204).send()
  }
}
