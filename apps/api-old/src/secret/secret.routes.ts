import type { ZodTypeProvider } from "@fastify/type-provider-zod"
import type { FastifyInstance } from "fastify"
import { secretSchemas } from "./secret.schemas.js"

export async function secretRoutes(app: FastifyInstance): Promise<void> {
  const router = app.withTypeProvider<ZodTypeProvider>()
  // create
  router.route({
    method: "POST",
    url: "/secrets",
    schema: { body: secretSchemas.create },
    handler: (request, reply) =>
      request.diScope.resolve("secretController").create(request, reply)
  })
  // findAll
  router.route({
    method: "GET",
    url: "/secrets",
    handler: (request, reply) =>
      request.diScope.resolve("secretController").findAll(request, reply)
  })
  // findById
  router.route({
    method: "GET",
    url: "/secrets/:id",
    schema: { params: secretSchemas.idParams },
    handler: (request, reply) =>
      request.diScope.resolve("secretController").findById(request, reply)
  })
  // updateById
  router.route({
    method: "PUT",
    url: "/secrets/:id",
    schema: { params: secretSchemas.idParams, body: secretSchemas.update },
    handler: (request, reply) =>
      request.diScope.resolve("secretController").updateById(request, reply)
  })
  // deleteById
  router.route({
    method: "DELETE",
    url: "/secrets/:id",
    schema: { params: secretSchemas.idParams },
    handler: (request, reply) =>
      request.diScope.resolve("secretController").deleteById(request, reply)
  })
}
