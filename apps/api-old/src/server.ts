import { fastifyAwilixPlugin } from "@fastify/awilix"
import cors from "@fastify/cors"
import multipart from "@fastify/multipart"
import {
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider
} from "@fastify/type-provider-zod"
import websocket from "@fastify/websocket"
import Fastify from "fastify"
import mongoose from "mongoose"
import { registerAiClient } from "./ai-client/index.js"
import { aiProviderRoutes, registerAiProvider } from "./ai-provider/index.js"
import { chatRoutes, registerChat } from "./chat/index.js"
import { config, registerConfig } from "./config/index.js"
import { registerDocumentAnalysis } from "./document-analysis/index.js"
import { embeddingRoutes, registerEmbedding } from "./embedding/index.js"
import { fileRoutes, registerFile } from "./file/index.js"
import { googleDriveRoutes, registerGoogleDrive } from "./google-drive/index.js"
import {
  registerIngestion,
  registerIngestionRoutes
} from "./ingestion/index.js"
import { nodeRoutes, registerNode } from "./node/index.js"
import {
  registerRelationship,
  relationshipRoutes
} from "./relationship/index.js"
import { registerSecret, secretRoutes } from "./secret/index.js"

const isDev = process.env.NODE_ENV !== "production"
const app = Fastify({
  logger: isDev
    ? {
        level: "info",
        transport: {
          target: "pino-pretty",
          options: {
            colorize: true,
            translateTime: "SYS:HH:MM:ss",
            ignore: "pid,hostname"
          }
        }
      }
    : true
}).withTypeProvider<ZodTypeProvider>()

app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)

await app.register(cors, {
  origin: config.UI_ORIGIN,
  methods: ["GET", "HEAD", "POST", "PUT", "DELETE"]
})
await app.register(multipart, { limits: { fileSize: 20 * 1024 * 1024 } })
await app.register(websocket)
await app.register(fastifyAwilixPlugin, {
  disposeOnClose: true,
  disposeOnResponse: true,
  strictBooleanEnforced: true
})

registerConfig(app.diContainer)
registerFile(app.diContainer)
registerAiProvider(app.diContainer)
registerAiClient(app.diContainer)
registerDocumentAnalysis(app.diContainer)
registerEmbedding(app.diContainer)
registerChat(app.diContainer)
registerNode(app.diContainer)
registerGoogleDrive(app.diContainer)
registerIngestion(app.diContainer)
registerRelationship(app.diContainer)
registerSecret(app.diContainer)

await app.register(aiProviderRoutes)
await app.register(chatRoutes)
await app.register(embeddingRoutes)
await app.register(fileRoutes)
await app.register(nodeRoutes)
await app.register(googleDriveRoutes)
await app.register(registerIngestionRoutes)
await app.register(relationshipRoutes)
await app.register(secretRoutes)

app.get("/hello", async () => ({ message: "Hello, World!" }))

try {
  await mongoose.connect(config.MONGO_URL)
  await app.listen({ port: config.PORT, host: "0.0.0.0" })
} catch (err) {
  app.log.error(err)
  process.exit(1)
}
