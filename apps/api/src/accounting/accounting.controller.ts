import type { FastifyReply, FastifyRequest } from "fastify";
import type { AccountingService } from "./accounting.service.js";

export class AccountingController {
  private readonly accountingService: AccountingService;

  constructor({ accountingService }: { accountingService: AccountingService }) {
    this.accountingService = accountingService;
  }

  public async uploadGasReceipts(
    request: FastifyRequest,
    reply: FastifyReply,
  ): Promise<{ files: string[] } | FastifyReply> {
    if (!request.isMultipart()) {
      return reply.code(400).send({ error: "Expected multipart/form-data" });
    }
    const files = await this.accountingService.uploadGasReceipts(
      request.files(),
    );
    return { files };
  }
}
