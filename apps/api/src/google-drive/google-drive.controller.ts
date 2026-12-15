import type { FastifyReply, FastifyRequest } from "fastify"
import type { GoogleDriveService } from "./google-drive.service.js"
import type { GoogleDriveAuthCallbackDto } from "./google-drive.types.js"

export class GoogleDriveController {
  private readonly googleDriveService: GoogleDriveService

  constructor({
    googleDriveService
  }: {
    googleDriveService: GoogleDriveService
  }) {
    this.googleDriveService = googleDriveService
  }

  public async authUrl(
    _request: FastifyRequest,
    reply: FastifyReply
  ): Promise<unknown> {
    return reply.code(200).send({
      authUrl: this.googleDriveService.getAuthUrl()
    })
  }

  public async callback(
    request: FastifyRequest<{ Body: GoogleDriveAuthCallbackDto }>,
    reply: FastifyReply
  ): Promise<unknown> {
    await this.googleDriveService.exchangeCode(request.body.code)
    return reply.code(200).send({ success: true })
  }

  public async status(
    _request: FastifyRequest,
    reply: FastifyReply
  ): Promise<unknown> {
    return reply.code(200).send({
      connected: await this.googleDriveService.isConnected()
    })
  }
}
