import type { ZodTypeProvider } from "@fastify/type-provider-zod"
import type { FastifyInstance } from "fastify"
import { fileSchemas } from "./file.schemas.js"

export async function fileRoutes(app: FastifyInstance): Promise<void> {
  const router = app.withTypeProvider<ZodTypeProvider>()
  // findAll
  router.route({
    method: "GET",
    url: "/files",
    handler: (request, reply) =>
      request.diScope.resolve("fileController").findAll(request, reply)
  })
  // findById
  router.route({
    method: "GET",
    url: "/files/:id",
    schema: { params: fileSchemas.idParams },
    handler: (request, reply) =>
      request.diScope.resolve("fileController").findById(request, reply)
  })
  // download
  router.route({
    method: "GET",
    url: "/files/:id/download",
    schema: { params: fileSchemas.idParams },
    handler: (request, reply) =>
      request.diScope.resolve("fileController").download(request, reply)
  })
  // deleteById
  router.route({
    method: "DELETE",
    url: "/files/:id",
    schema: { params: fileSchemas.idParams },
    handler: (request, reply) =>
      request.diScope.resolve("fileController").deleteById(request, reply)
  })
}
