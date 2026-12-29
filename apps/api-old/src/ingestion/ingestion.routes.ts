import type { FastifyInstance } from "fastify"

export async function registerIngestionRoutes(
  app: FastifyInstance
): Promise<void> {
  app.post("/ingestion", async (request, reply) => {
    return request.diScope.resolve("ingestionController").ingest(request, reply)
  })
}
