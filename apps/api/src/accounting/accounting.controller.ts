import type { FastifyReply, FastifyRequest } from 'fastify'
import { accountingService } from './accounting.service.js'

async function uploadGasReceipts(request: FastifyRequest, reply: FastifyReply) {
  if (!request.isMultipart()) {
    return reply
      .code(400)
      .send({ error: 'Expected multipart/form-data' })
  }
  const files = await accountingService.uploadGasReceipts(request.files())
  return { files }
}

export const accountingController = {
  uploadGasReceipts,
}
