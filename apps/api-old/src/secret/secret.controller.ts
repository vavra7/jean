import type { FastifyReply, FastifyRequest } from "fastify"
import type { SecretService } from "./secret.service.js"
import type {
  SecretCreateDto,
  SecretIdParams,
  SecretUpdateDto
} from "./secret.types.js"

export class SecretController {
  private readonly secretService: SecretService

  constructor({ secretService }: { secretService: SecretService }) {
    this.secretService = secretService
  }

  public async create(
    request: FastifyRequest<{ Body: SecretCreateDto }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const secret = await this.secretService.create(request.body)
    return reply.code(201).send(secret)
  }

  public async findAll(
    _request: FastifyRequest,
    reply: FastifyReply
  ): Promise<unknown> {
    const secrets = await this.secretService.findAll()
    return reply.code(200).send(secrets)
  }

  public async findById(
    request: FastifyRequest<{ Params: SecretIdParams }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const secret = await this.secretService.findById(request.params.id)
    if (!secret) {
      return reply
        .code(404)
        .send({ error: `Secret with id ${request.params.id} not found` })
    }
    return reply.code(200).send(secret)
  }

  public async updateById(
    request: FastifyRequest<{ Params: SecretIdParams; Body: SecretUpdateDto }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const secret = await this.secretService.updateById(
      request.params.id,
      request.body
    )
    if (!secret) {
      return reply
        .code(404)
        .send({ error: `Secret with id ${request.params.id} not found` })
    }
    return reply.code(200).send(secret)
  }

  public async deleteById(
    request: FastifyRequest<{ Params: SecretIdParams }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const secret = await this.secretService.deleteById(request.params.id)
    if (!secret) {
      return reply
        .code(404)
        .send({ error: `Secret with id ${request.params.id} not found` })
    }
    return reply.code(204).send()
  }
}
