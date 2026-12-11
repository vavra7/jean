import type { ZodTypeProvider } from "@fastify/type-provider-zod"
import type { FastifyInstance } from "fastify"
import { entitySchemas } from "./entity.schemas.js"

export async function entityRoutes(app: FastifyInstance): Promise<void> {
  const router = app.withTypeProvider<ZodTypeProvider>()
  // create
  router.route({
    method: "POST",
    url: "/entities",
    schema: { body: entitySchemas.create },
    handler: (request, reply) =>
      request.diScope.resolve("entityController").create(request, reply)
  })
  // findAll
  router.route({
    method: "GET",
    url: "/entities",
    handler: (request, reply) =>
      request.diScope.resolve("entityController").findAll(request, reply)
  })
  // findById
  router.route({
    method: "GET",
    url: "/entities/:id",
    schema: { params: entitySchemas.idParams },
    handler: (request, reply) =>
      request.diScope.resolve("entityController").findById(request, reply)
  })
  // updateById
  router.route({
    method: "PUT",
    url: "/entities/:id",
    schema: { params: entitySchemas.idParams, body: entitySchemas.update },
    handler: (request, reply) =>
      request.diScope.resolve("entityController").updateById(request, reply)
  })
  // deleteById
  router.route({
    method: "DELETE",
    url: "/entities/:id",
    schema: { params: entitySchemas.idParams },
    handler: (request, reply) =>
      request.diScope.resolve("entityController").deleteById(request, reply)
  })
}
