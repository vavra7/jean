import type { FastifyInstance } from 'fastify'
import { saveGasFiles } from './accountingService.js'

export const registerAccountingRoutes = (app: FastifyInstance): void => {
  app.post('/accounting/gas', async (request, reply) => {
    if (!request.isMultipart()) {
      return reply
        .code(400)
        .send({ error: 'Expected multipart/form-data' })
    }

    return { files: await saveGasFiles(request.files()) }
  })
}
