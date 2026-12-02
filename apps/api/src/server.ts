import './env.js'
import Fastify from 'fastify'
import multipart from '@fastify/multipart'
import { registerAccountingRoutes } from './accounting/accountingController.js'
import { graph } from './graph.js'
import { renameReceipts } from './rename-receipts.js'
import { uploadAsdfPdfToRoot } from './google-drive/file-upload.js'
import {
  getGoogleDriveAuthUrl,
  getGoogleDriveRefreshToken,
} from './google-drive/get-refresh-token.js'

const app = Fastify({ logger: true })

await app.register(multipart)

app.get('/hello', async () => ({ message: 'Hello, World!' }))

registerAccountingRoutes(app)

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
