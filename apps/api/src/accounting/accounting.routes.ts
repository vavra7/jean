import { FastifyInstance } from "fastify"
import { accountingController } from "./accounting.controller"
import { CreateAccountingBodySchema } from "./accounting.schema"

export async function accountingRoutes(
  app: FastifyInstance
) {
  app.post(
    "/accounting/gas",
    {
      schema: {
        body: CreateAccountingBodySchema,
      },
    },
    accountingController.uploadGasReceipts
  )
}
