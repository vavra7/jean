import "dotenv/config"
import Fastify from "fastify"
import { createAiProviderHandler } from "./features/create-ai-provider/handler.js"
import { deleteAiProviderHandler } from "./features/delete-ai-provider/handler.js"
import { listAiProvidersHandler } from "./features/list-ai-providers/handler.js"
import { listSecretsHandler } from "./features/list-secrets/handler.js"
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
  const port = Number(process.env.PORT)
  if (!process.env.PORT || Number.isNaN(port)) {
    throw new Error("PORT is not set")
  }
  if (!process.env.HOST) {
    throw new Error("HOST is not set")
  }
  await app.listen({ port, host: process.env.HOST })
} catch (err) {
  app.log.error(err)
  process.exit(1)
}
