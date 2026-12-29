import "dotenv/config"
import Fastify from "fastify"
import { listSecretsHandler } from "./features/list-secrets/handler.js"
import { connectDb } from "./shared/db.js"
import { logger } from "./shared/logger.js"

const app = Fastify({ logger })

app.get("/secrets", listSecretsHandler)

try {
  await connectDb()
  const port = Number(process.env.PORT)
  if (!process.env.PORT || Number.isNaN(port)) {
    throw new Error("PORT is not set")
  }
  await app.listen({ port })
} catch (err) {
  app.log.error(err)
  process.exit(1)
}
