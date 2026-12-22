import type { ZodTypeProvider } from "@fastify/type-provider-zod"
import type { FastifyInstance } from "fastify"
import { nodeSchemas } from "./node.schemas.js"

export async function nodeRoutes(app: FastifyInstance): Promise<void> {
  const router = app.withTypeProvider<ZodTypeProvider>()
  // create
  router.route({
    method: "POST",
    url: "/nodes",
    schema: { body: nodeSchemas.create },
    handler: (request, reply) =>
      request.diScope.resolve("nodeController").create(request, reply)
  })
  // findAll
  router.route({
    method: "GET",
    url: "/nodes",
    handler: (request, reply) =>
      request.diScope.resolve("nodeController").findAll(request, reply)
  })
  // findById
  router.route({
    method: "GET",
    url: "/nodes/:id",
    schema: { params: nodeSchemas.idParams },
    handler: (request, reply) =>
      request.diScope.resolve("nodeController").findById(request, reply)
  })
  // updateById
  router.route({
    method: "PUT",
    url: "/nodes/:id",
    schema: { params: nodeSchemas.idParams, body: nodeSchemas.update },
    handler: (request, reply) =>
      request.diScope.resolve("nodeController").updateById(request, reply)
  })
  // deleteById
  router.route({
    method: "DELETE",
    url: "/nodes/:id",
    schema: { params: nodeSchemas.idParams },
    handler: (request, reply) =>
      request.diScope.resolve("nodeController").deleteById(request, reply)
  })
}
