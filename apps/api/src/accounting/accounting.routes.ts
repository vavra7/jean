import { FastifyInstance } from "fastify"
import { accountingController } from "./accounting.controller.js"

export async function accountingRoutes(
  app: FastifyInstance
) {
  app.post(
    "/accounting/gas",
    accountingController.uploadGasReceipts
  )
}
