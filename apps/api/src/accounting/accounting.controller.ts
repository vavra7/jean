import type { FastifyReply, FastifyRequest } from 'fastify'

async function uploadGasReceipts(request: FastifyRequest, reply: FastifyReply) {
  if (!request.isMultipart()) {
    return reply
      .code(400)
      .send({ error: 'Expected multipart/form-data' })
  }
  const body = request.body as { files?: string | string[] }
  return { files: body.files ? [body.files].flat() : [] }
}

export const accountingController = {
  uploadGasReceipts
}
