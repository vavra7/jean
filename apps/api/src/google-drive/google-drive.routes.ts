import type { ZodTypeProvider } from "@fastify/type-provider-zod"
import type { FastifyInstance } from "fastify"
import { googleDriveSchemas } from "./google-drive.schemas.js"

export async function googleDriveRoutes(app: FastifyInstance): Promise<void> {
  const router = app.withTypeProvider<ZodTypeProvider>()
  // authUrl
  router.route({
    method: "GET",
    url: "/google-drive/auth-url",
    handler: (request, reply) =>
      request.diScope
        .resolve("googleDriveController")
        .getAuthUrl(request, reply)
  })
  // callback
  router.route({
    method: "POST",
    url: "/google-drive/auth/callback",
    schema: { body: googleDriveSchemas.authCallbackBody },
    handler: (request, reply) =>
      request.diScope
        .resolve("googleDriveController")
        .handleCallback(request, reply)
  })
  // status
  router.route({
    method: "GET",
    url: "/google-drive/status",
    handler: (request, reply) =>
      request.diScope.resolve("googleDriveController").getStatus(request, reply)
  })
}
