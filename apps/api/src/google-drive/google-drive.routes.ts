import type { ZodTypeProvider } from "@fastify/type-provider-zod"
import type { FastifyInstance } from "fastify"
import { googleDriveSchemas } from "./google-drive.schemas.js"

export async function googleDriveRoutes(app: FastifyInstance): Promise<void> {
  const router = app.withTypeProvider<ZodTypeProvider>()
  // getAuthUrl
  router.route({
    method: "GET",
    url: "/google-drive/auth-url",
    handler: (request, reply) =>
      request.diScope
        .resolve("googleDriveController")
        .getAuthUrl(request, reply)
  })
  // handleCallback
  router.route({
    method: "POST",
    url: "/google-drive/auth/callback",
    schema: { body: googleDriveSchemas.authCallbackBody },
    handler: (request, reply) =>
      request.diScope
        .resolve("googleDriveController")
        .handleCallback(request, reply)
  })
  // getStatus
  router.route({
    method: "GET",
    url: "/google-drive/status",
    handler: (request, reply) =>
      request.diScope.resolve("googleDriveController").getStatus(request, reply)
  })
}
