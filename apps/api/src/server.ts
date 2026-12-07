import { env } from './config/env.js'
import Fastify from 'fastify'
import cors from '@fastify/cors'
import multipart from '@fastify/multipart'
import { accountingRoutes } from './accounting/accounting.routes.js'
import { graph } from './graph.js'
import { fileUploadService } from './google-drive/file-upload.js'
import { googleDriveAuthService } from './google-drive/get-refresh-token.js'

const app = Fastify({ logger: true })

await app.register(cors, { origin: env.UI_ORIGIN })

await app.register(multipart)

await app.register(accountingRoutes)

app.get('/hello', async () => ({ message: 'Hello, World!' }))

app.post<{ Body: { text: string } }>('/langgraph', async (request) =>
  graph.invoke({ text: request.body.text ?? '' }),
)

app.post<{ Body: { code?: string } }>(
  '/google-drive/refresh-token',
  async (request) => {
    const code = request.body?.code?.trim()
    if (!code) return { authUrl: googleDriveAuthService.getGoogleDriveAuthUrl() }
    return {
      refreshToken: await googleDriveAuthService.getGoogleDriveRefreshToken(code),
    }
  },
)

app.post('/google-drive/upload', async () => ({
  id: await fileUploadService.uploadAsdfPdfToRoot(),
}))

try {
  await app.listen({ port: env.PORT, host: '0.0.0.0' })
} catch (err) {
  app.log.error(err)
  process.exit(1)
}
