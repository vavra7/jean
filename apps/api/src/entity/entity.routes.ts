import type { FastifyInstance } from "fastify";

export async function entityRoutes(app: FastifyInstance): Promise<void> {
  app.post("/entities", async (request, reply) => {
    return request.diScope.resolve("entityController").create(request, reply);
  });
}
