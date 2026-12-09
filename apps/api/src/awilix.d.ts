import type { AccountingController } from "./accounting/accounting.controller.js";
import type { AccountingService } from "./accounting/accounting.service.js";
import type { ReceiptDateService } from "./accounting/receipt-date.js";

declare module "@fastify/awilix" {
  interface Cradle {
    accountingController: AccountingController;
    accountingService: AccountingService;
    receiptDateService: ReceiptDateService;
  }
}
