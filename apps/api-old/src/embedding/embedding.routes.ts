import type { ZodTypeProvider } from "@fastify/type-provider-zod"
import type { FastifyInstance } from "fastify"
import { embeddingSchemas } from "./embedding.schemas.js"

export async function embeddingRoutes(app: FastifyInstance): Promise<void> {
  const router = app.withTypeProvider<ZodTypeProvider>()
  // search
  router.route({
    method: "POST",
    url: "/embeddings/search",
    schema: { body: embeddingSchemas.search },
    handler: (request, reply) =>
      request.diScope.resolve("embeddingController").search(request, reply)
  })
}
