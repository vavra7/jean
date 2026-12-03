import './env'
import Fastify from 'fastify'
import multipart from '@fastify/multipart'
import { accountingController } from './accounting/accounting.controller'
import { gasReceiptService } from './accounting/accounting.service'
import { CreateAccountingBodySchema } from './accounting/accounting.schema'
import { graph } from './graph'
import { renameReceipts } from './rename-receipts'
import { uploadAsdfPdfToRoot } from './google-drive/file-upload'
import {
  getGoogleDriveAuthUrl,
  getGoogleDriveRefreshToken,
} from './google-drive/get-refresh-token'

const app = Fastify({ logger: true })

await app.register(multipart, {
  attachFieldsToBody: 'keyValues',
  onFile: gasReceiptService.saveGasFile,
})

app.get('/hello', async () => ({ message: 'Hello, World!' }))

app.post('/accounting/gas', {
  schema: {
    body: CreateAccountingBodySchema,
  },
}, accountingController.uploadGasReceipts)

app.post<{ Body: { text: string } }>('/langgraph', async (request) =>
  graph.invoke({ text: request.body.text ?? '' }),
)

app.post<{ Body: { path: string } }>('/rename-receipts', async (request) =>
  renameReceipts(request.body.path),
)

app.post<{ Body: { code?: string } }>(
  '/google-drive/refresh-token',
  async (request) => {
    const code = request.body?.code?.trim()
    if (!code) return { authUrl: getGoogleDriveAuthUrl() }

    return { refreshToken: await getGoogleDriveRefreshToken(code) }
  },
)

app.post('/google-drive/upload', async () => ({
  id: await uploadAsdfPdfToRoot(),
}))

const port = Number(process.env.PORT)

try {
  await app.listen({ port, host: '0.0.0.0' })
} catch (err) {
  app.log.error(err)
  process.exit(1)
}
