import type { FastifyInstance } from "fastify";

export async function accountingRoutes(app: FastifyInstance): Promise<void> {
  app.post("/accounting/gas", async (request, reply) => {
    return request.diScope
      .resolve("accountingController")
      .uploadGasReceipts(request, reply);
  });
}
