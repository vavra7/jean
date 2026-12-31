import type { FastifyReply, FastifyRequest } from "fastify"

export function errorHandlerMiddleware(
  error: Error & { statusCode?: number },
  _request: FastifyRequest,
  reply: FastifyReply
): void {
  const { message, statusCode = 500 } = error
  reply.status(statusCode).send({ error: message })
}
