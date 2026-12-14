import type { ZodTypeProvider } from "@fastify/type-provider-zod"
import type { FastifyInstance } from "fastify"
import { tokenSchemas } from "./token.schemas.js"

export async function tokenRoutes(app: FastifyInstance): Promise<void> {
  const router = app.withTypeProvider<ZodTypeProvider>()
  // create
  router.route({
    method: "POST",
    url: "/tokens",
    schema: { body: tokenSchemas.create },
    handler: (request, reply) =>
      request.diScope.resolve("tokenController").create(request, reply)
  })
  // findAll
  router.route({
    method: "GET",
    url: "/tokens",
    handler: (request, reply) =>
      request.diScope.resolve("tokenController").findAll(request, reply)
  })
  // findById
  router.route({
    method: "GET",
    url: "/tokens/:id",
    schema: { params: tokenSchemas.idParams },
    handler: (request, reply) =>
      request.diScope.resolve("tokenController").findById(request, reply)
  })
  // updateById
  router.route({
    method: "PUT",
    url: "/tokens/:id",
    schema: { params: tokenSchemas.idParams, body: tokenSchemas.update },
    handler: (request, reply) =>
      request.diScope.resolve("tokenController").updateById(request, reply)
  })
  // deleteById
  router.route({
    method: "DELETE",
    url: "/tokens/:id",
    schema: { params: tokenSchemas.idParams },
    handler: (request, reply) =>
      request.diScope.resolve("tokenController").deleteById(request, reply)
  })
}
