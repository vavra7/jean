import { asClass, type AwilixContainer } from "awilix"
import { AiClientService } from "./ai-client.service.js"

export { AiClientService }
export type { AiChatMessage } from "./ai-client.types.js"

export function registerAiClient(container: AwilixContainer): void {
  container.register({
    aiClientService: asClass(AiClientService).scoped()
  })
}
