import { asClass, type AwilixContainer } from "awilix"
import { IngestionController } from "./ingestion.controller.js"
import { IngestionService } from "./ingestion.service.js"

export { IngestionController, IngestionService }
export { registerIngestionRoutes } from "./ingestion.routes.js"

export function registerIngestion(container: AwilixContainer): void {
  container.register({
    ingestionService: asClass(IngestionService).scoped(),
    ingestionController: asClass(IngestionController).scoped()
  })
}
