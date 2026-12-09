import type { FastifyInstance } from "fastify";

export async function entityRoutes(app: FastifyInstance): Promise<void> {
  app.post("/entities", async (request, reply) => {
    return request.diScope.resolve("entityController").create(request, reply);
  });
  app.get("/entities", async (request, reply) => {
    return request.diScope.resolve("entityController").list(request, reply);
  });
  app.get("/entities/:id", async (request, reply) => {
    return request.diScope.resolve("entityController").getById(request, reply);
  });
  app.put("/entities/:id", async (request, reply) => {
    return request.diScope.resolve("entityController").update(request, reply);
  });
  app.delete("/entities/:id", async (request, reply) => {
    return request.diScope.resolve("entityController").delete(request, reply);
  });
}
