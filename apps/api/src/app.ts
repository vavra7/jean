import multipartPlugin from "@fastify/multipart"
import websocketPlugin from "@fastify/websocket"
import Fastify from "fastify"
import { chatHandler } from "./features/ai/chat/handler.js"
import { createAiProviderHandler } from "./features/ai-providers/create-ai-provider/handler.js"
import { deleteAiProviderHandler } from "./features/ai-providers/delete-ai-provider/handler.js"
import { getAiProviderHandler } from "./features/ai-providers/get-ai-provider/handler.js"
import { listAiProvidersHandler } from "./features/ai-providers/list-ai-providers/handler.js"
import { updateAiProviderHandler } from "./features/ai-providers/update-ai-provider/handler.js"
import { getAuthUrlHandler } from "./features/google-drive/get-auth-url/handler.js"
import { getDriveStatusHandler } from "./features/google-drive/get-status/handler.js"
import { handleCallbackHandler } from "./features/google-drive/handle-callback/handler.js"
import { ingestHandler } from "./features/ingestion/ingest/handler.js"
import { createSecretHandler } from "./features/secrets/create-secret/handler.js"
import { deleteSecretHandler } from "./features/secrets/delete-secret/handler.js"
import { getSecretHandler } from "./features/secrets/get-secret/handler.js"
import { listSecretsHandler } from "./features/secrets/list-secrets/handler.js"
import { updateSecretHandler } from "./features/secrets/update-secret/handler.js"
import { config } from "./shared/config.js"
import { connectDb } from "./shared/db.js"
import { logger } from "./shared/logger.js"
import {
  corsMiddleware,
  corsMiddlewareOptions
} from "./shared/middlewares/cors-middleware.js"
import { errorHandlerMiddleware } from "./shared/middlewares/error-handler-middleware.js"

const app = Fastify({ logger })

await app.register(corsMiddleware, corsMiddlewareOptions)
await app.register(multipartPlugin)
await app.register(websocketPlugin)

app.post("/secrets", createSecretHandler)
app.get("/secrets", listSecretsHandler)
app.get("/secrets/:id", getSecretHandler)
app.put("/secrets/:id", updateSecretHandler)
app.delete("/secrets/:id", deleteSecretHandler)
app.post("/ai-providers", createAiProviderHandler)
app.get("/ai-providers", listAiProvidersHandler)
app.get("/ai-providers/:id", getAiProviderHandler)
app.put("/ai-providers/:id", updateAiProviderHandler)
app.delete("/ai-providers/:id", deleteAiProviderHandler)
app.get("/ai/chat", { websocket: true }, chatHandler)
app.get("/google-drive/auth-url", getAuthUrlHandler)
app.post("/google-drive/auth-callback", handleCallbackHandler)
app.get("/google-drive/status", getDriveStatusHandler)
app.post("/ingestion", ingestHandler)

app.setErrorHandler(errorHandlerMiddleware)

try {
  await connectDb()
  await app.listen({ port: config.port, host: config.host })
} catch (err) {
  app.log.error(err)
  process.exit(1)
}
