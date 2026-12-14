import type { FastifyReply, FastifyRequest } from "fastify"
import type { TokenService } from "./token.service.js"
import type {
  TokenCreateDto,
  TokenIdParams,
  TokenUpdateDto
} from "./token.types.js"

export class TokenController {
  private readonly tokenService: TokenService

  constructor({ tokenService }: { tokenService: TokenService }) {
    this.tokenService = tokenService
  }

  public async create(
    request: FastifyRequest<{ Body: TokenCreateDto }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const token = await this.tokenService.create(request.body)
    return reply.code(201).send(token)
  }

  public async findAll(
    _request: FastifyRequest,
    reply: FastifyReply
  ): Promise<unknown> {
    const tokens = await this.tokenService.findAll()
    return reply.code(200).send(tokens)
  }

  public async findById(
    request: FastifyRequest<{ Params: TokenIdParams }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const token = await this.tokenService.findById(request.params.id)
    if (!token) {
      return reply
        .code(404)
        .send({ error: `Token with id ${request.params.id} not found` })
    }
    return reply.code(200).send(token)
  }

  public async updateById(
    request: FastifyRequest<{ Params: TokenIdParams; Body: TokenUpdateDto }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const token = await this.tokenService.updateById(
      request.params.id,
      request.body
    )
    if (!token) {
      return reply
        .code(404)
        .send({ error: `Token with id ${request.params.id} not found` })
    }
    return reply.code(200).send(token)
  }

  public async deleteById(
    request: FastifyRequest<{ Params: TokenIdParams }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const token = await this.tokenService.deleteById(request.params.id)
    if (!token) {
      return reply
        .code(404)
        .send({ error: `Token with id ${request.params.id} not found` })
    }
    return reply.code(204).send()
  }
}
