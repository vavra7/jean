import type { ZodTypeProvider } from "@fastify/type-provider-zod"
import type { FastifyInstance } from "fastify"
import { relationshipSchemas } from "./relationship.schemas.js"

export async function relationshipRoutes(app: FastifyInstance): Promise<void> {
  const router = app.withTypeProvider<ZodTypeProvider>()
  router.route({
    method: "POST",
    url: "/relationships",
    schema: { body: relationshipSchemas.create },
    handler: (request, reply) =>
      request.diScope.resolve("relationshipController").create(request, reply)
  })
  router.route({
    method: "GET",
    url: "/relationships",
    handler: (request, reply) =>
      request.diScope.resolve("relationshipController").findAll(request, reply)
  })
  router.route({
    method: "GET",
    url: "/relationships/:id",
    schema: { params: relationshipSchemas.idParams },
    handler: (request, reply) =>
      request.diScope.resolve("relationshipController").findById(request, reply)
  })
  router.route({
    method: "PUT",
    url: "/relationships/:id",
    schema: {
      params: relationshipSchemas.idParams,
      body: relationshipSchemas.update
    },
    handler: (request, reply) =>
      request.diScope
        .resolve("relationshipController")
        .updateById(request, reply)
  })
  router.route({
    method: "DELETE",
    url: "/relationships/:id",
    schema: { params: relationshipSchemas.idParams },
    handler: (request, reply) =>
      request.diScope
        .resolve("relationshipController")
        .deleteById(request, reply)
  })
}
