import type { FastifyReply, FastifyRequest } from "fastify"
import type { GoogleDriveService } from "./google-drive.service.js"
import type { GoogleDriveAuthCallbackBodyDto } from "./google-drive.types.js"

export class GoogleDriveController {
  private readonly googleDriveService: GoogleDriveService

  constructor({
    googleDriveService
  }: {
    googleDriveService: GoogleDriveService
  }) {
    this.googleDriveService = googleDriveService
  }

  public async getAuthUrl(
    _request: FastifyRequest,
    reply: FastifyReply
  ): Promise<unknown> {
    return reply.code(200).send(this.googleDriveService.getAuthUrl())
  }

  public async handleCallback(
    request: FastifyRequest<{ Body: GoogleDriveAuthCallbackBodyDto }>,
    reply: FastifyReply
  ): Promise<unknown> {
    await this.googleDriveService.exchangeCode(request.body.code)
    return reply.code(204).send()
  }

  public async getStatus(
    _request: FastifyRequest,
    reply: FastifyReply
  ): Promise<unknown> {
    return reply.code(200).send(await this.googleDriveService.isConnected())
  }
}
