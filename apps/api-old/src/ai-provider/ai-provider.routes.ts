import type { ZodTypeProvider } from "@fastify/type-provider-zod"
import type { FastifyInstance } from "fastify"
import { aiProviderSchemas } from "./ai-provider.schemas.js"

export async function aiProviderRoutes(app: FastifyInstance): Promise<void> {
  const router = app.withTypeProvider<ZodTypeProvider>()
  // create
  router.route({
    method: "POST",
    url: "/ai-providers",
    schema: { body: aiProviderSchemas.create },
    handler: (request, reply) =>
      request.diScope.resolve("aiProviderController").create(request, reply)
  })
  // findAll
  router.route({
    method: "GET",
    url: "/ai-providers",
    handler: (request, reply) =>
      request.diScope.resolve("aiProviderController").findAll(request, reply)
  })
  // findById
  router.route({
    method: "GET",
    url: "/ai-providers/:id",
    schema: { params: aiProviderSchemas.idParams },
    handler: (request, reply) =>
      request.diScope.resolve("aiProviderController").findById(request, reply)
  })
  // updateById
  router.route({
    method: "PUT",
    url: "/ai-providers/:id",
    schema: {
      params: aiProviderSchemas.idParams,
      body: aiProviderSchemas.update
    },
    handler: (request, reply) =>
      request.diScope.resolve("aiProviderController").updateById(request, reply)
  })
  // deleteById
  router.route({
    method: "DELETE",
    url: "/ai-providers/:id",
    schema: { params: aiProviderSchemas.idParams },
    handler: (request, reply) =>
      request.diScope.resolve("aiProviderController").deleteById(request, reply)
  })
  // ping
  router.route({
    method: "POST",
    url: "/ai-providers/:id/ping",
    schema: { params: aiProviderSchemas.idParams },
    handler: (request, reply) =>
      request.diScope.resolve("aiProviderController").ping(request, reply)
  })
}
