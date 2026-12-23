import { asClass, type AwilixContainer } from "awilix"
import { SecretController } from "./secret.controller.js"
import { SecretRepository } from "./secret.repository.js"
import { SecretService } from "./secret.service.js"

export { SecretController, SecretRepository, SecretService }
export { secretRoutes } from "./secret.routes.js"

export function registerSecret(container: AwilixContainer): void {
  container.register({
    secretRepository: asClass(SecretRepository).scoped(),
    secretService: asClass(SecretService).scoped(),
    secretController: asClass(SecretController).scoped()
  })
}
