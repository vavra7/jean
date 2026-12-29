import { asClass, type AwilixContainer } from "awilix"
import { AiProviderController } from "./ai-provider.controller.js"
import { AiProviderRepository } from "./ai-provider.repository.js"
import { AiProviderService } from "./ai-provider.service.js"

export { AiProviderController, AiProviderRepository, AiProviderService }
export { AiProviderKind } from "./ai-provider.enums.js"
export { aiProviderRoutes } from "./ai-provider.routes.js"

export function registerAiProvider(container: AwilixContainer): void {
  container.register({
    aiProviderRepository: asClass(AiProviderRepository).scoped(),
    aiProviderService: asClass(AiProviderService).scoped(),
    aiProviderController: asClass(AiProviderController).scoped()
  })
}
