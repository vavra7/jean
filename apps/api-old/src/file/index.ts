import { asClass, type AwilixContainer } from "awilix"
import { FileController } from "./file.controller.js"
import { FileRepository } from "./file.repository.js"
import { FileService } from "./file.service.js"

export { FileController, FileRepository, FileService }
export { fileRoutes } from "./file.routes.js"

export function registerFile(container: AwilixContainer): void {
  container.register({
    fileRepository: asClass(FileRepository).scoped(),
    fileService: asClass(FileService).scoped(),
    fileController: asClass(FileController).scoped()
  })
}
