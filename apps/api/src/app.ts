import Fastify from "fastify"
import { createAiProviderHandler } from "./features/ai-providers/create-ai-provider/handler.js"
import { deleteAiProviderHandler } from "./features/ai-providers/delete-ai-provider/handler.js"
import { listAiProvidersHandler } from "./features/ai-providers/list-ai-providers/handler.js"
import { listSecretsHandler } from "./features/secrets/list-secrets/handler.js"
import { config } from "./shared/config.js"
import { corsOptions, corsPlugin } from "./shared/cors.js"
import { connectDb } from "./shared/db.js"
import { errorHandler } from "./shared/error-handler.js"
import { logger } from "./shared/logger.js"

const app = Fastify({ logger })

await app.register(corsPlugin, corsOptions)

app.get("/secrets", listSecretsHandler)
app.post("/ai-providers", createAiProviderHandler)
app.get("/ai-providers", listAiProvidersHandler)
app.delete("/ai-providers/:id", deleteAiProviderHandler)

app.setErrorHandler(errorHandler)

try {
  await connectDb()
  await app.listen({ port: config.port, host: config.host })
} catch (err) {
  app.log.error(err)
  process.exit(1)
}
