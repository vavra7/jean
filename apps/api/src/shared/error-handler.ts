import type { FastifyInstance } from "fastify"

export function registerErrorHandler(app: FastifyInstance): void {
  app.setErrorHandler((error, _request, reply) => {
    const { message, statusCode = 500 } = error as Error & {
      statusCode?: number
    }
    reply.status(statusCode).send({ error: message })
  })
}
