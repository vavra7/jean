import { fastifyAwilixPlugin } from "@fastify/awilix"
import cors from "@fastify/cors"
import multipart from "@fastify/multipart"
import {
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider
} from "@fastify/type-provider-zod"
import Fastify from "fastify"
import mongoose from "mongoose"
import { accountingRoutes } from "./accounting/accounting.routes.js"
import { registerAccounting } from "./accounting/index.js"
import { config, registerConfig } from "./config/index.js"
import { entityRoutes } from "./entity/entity.routes.js"
import { registerEntity } from "./entity/index.js"
import { fileUploadService } from "./google-drive/file-upload.js"
import { googleDriveAuthService } from "./google-drive/get-refresh-token.js"
import { graph } from "./graph.js"

const app = Fastify({ logger: true }).withTypeProvider<ZodTypeProvider>()

app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)
app.setErrorHandler((err: unknown, _request, reply) => {
  if (
    typeof err === "object" &&
    err !== null &&
    "validation" in err &&
    err.validation
  ) {
    return reply.code(400).send({ error: "Invalid request" })
  }
  if (typeof err === "object" && err !== null && "statusCode" in err) {
    const statusCode = (err as { statusCode?: unknown }).statusCode
    if (typeof statusCode === "number") {
      const message =
        "message" in err &&
        typeof (err as { message?: unknown }).message === "string"
          ? (err as { message: string }).message
          : "Error"
      return reply.code(statusCode).send({ error: message })
    }
  }
  app.log.error(err)
  return reply.code(500).send({ error: "Internal Server Error" })
})

await app.register(cors, { origin: config.UI_ORIGIN })
await app.register(multipart)
await app.register(fastifyAwilixPlugin, {
  disposeOnClose: true,
  disposeOnResponse: true,
  strictBooleanEnforced: true
})

registerConfig(app.diContainer)
registerAccounting(app.diContainer)
registerEntity(app.diContainer)

await app.register(accountingRoutes)
await app.register(entityRoutes)

app.get("/hello", async () => ({ message: "Hello, World!" }))
app.post<{ Body: { text: string } }>("/langgraph", async request =>
  graph.invoke({ text: request.body.text ?? "" })
)
app.post<{ Body: { code: string | null } }>(
  "/google-drive/refresh-token",
  async request => {
    const code = request.body?.code?.trim()
    if (!code)
      return { authUrl: googleDriveAuthService.getGoogleDriveAuthUrl() }
    return {
      refreshToken:
        await googleDriveAuthService.getGoogleDriveRefreshToken(code)
    }
  }
)
app.post("/google-drive/upload", async () => ({
  id: await fileUploadService.uploadAsdfPdfToRoot()
}))

try {
  await mongoose.connect(config.MONGO_URL)
  await app.listen({ port: config.PORT, host: "0.0.0.0" })
} catch (err) {
  app.log.error(err)
  process.exit(1)
}
