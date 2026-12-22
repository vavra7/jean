import type { FastifyReply, FastifyRequest } from "fastify"
import type { FileService } from "./file.service.js"
import type { FileIdParams } from "./file.types.js"

export class FileController {
  private readonly fileService: FileService

  constructor({ fileService }: { fileService: FileService }) {
    this.fileService = fileService
  }

  public async findAll(
    _request: FastifyRequest,
    reply: FastifyReply
  ): Promise<unknown> {
    const files = await this.fileService.findAll()
    return reply.code(200).send(files)
  }

  public async findById(
    request: FastifyRequest<{ Params: FileIdParams }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const file = await this.fileService.findById(request.params.id)
    if (!file) {
      return reply
        .code(404)
        .send({ error: `File with id ${request.params.id} not found` })
    }
    return reply.code(200).send(file)
  }

  public async download(
    request: FastifyRequest<{ Params: FileIdParams }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const download = await this.fileService.download(request.params.id)
    if (!download) {
      return reply
        .code(404)
        .send({ error: `File with id ${request.params.id} not found` })
    }
    return reply
      .header("Content-Type", download.mimeType)
      .header("Content-Length", download.size)
      .header(
        "Content-Disposition",
        `attachment; filename="${download.name.replace(/"/g, '\\"')}"`
      )
      .send(download.stream)
  }

  public async deleteById(
    request: FastifyRequest<{ Params: FileIdParams }>,
    reply: FastifyReply
  ): Promise<unknown> {
    const file = await this.fileService.deleteById(request.params.id)
    if (!file) {
      return reply
        .code(404)
        .send({ error: `File with id ${request.params.id} not found` })
    }
    return reply.code(204).send()
  }
}
