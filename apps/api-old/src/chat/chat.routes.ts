import type { FastifyInstance } from "fastify"

export async function chatRoutes(app: FastifyInstance): Promise<void> {
  app.get("/ai-chat", { websocket: true }, (socket, request) =>
    request.diScope.resolve("chatController").send(socket)
  )
}
