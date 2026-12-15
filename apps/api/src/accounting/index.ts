import { asClass, type AwilixContainer } from "awilix"
import { AccountingController } from "./accounting.controller.js"
import { AccountingService } from "./accounting.service.js"
import { ReceiptDateService } from "./receipt-date.js"

export { AccountingController, AccountingService, ReceiptDateService }
export { accountingRoutes } from "./accounting.routes.js"

export function registerAccounting(container: AwilixContainer): void {
  container.register({
    receiptDateService: asClass(ReceiptDateService).scoped(),
    accountingService: asClass(AccountingService).scoped(),
    accountingController: asClass(AccountingController).scoped()
  })
}
