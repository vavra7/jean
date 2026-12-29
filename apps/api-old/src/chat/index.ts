import { asClass, type AwilixContainer } from "awilix"
import { ChatController } from "./chat.controller.js"
import { ChatRepository } from "./chat.repository.js"
import { ChatService } from "./chat.service.js"

export { ChatController, ChatRepository, ChatService }
export { chatRoutes } from "./chat.routes.js"

export function registerChat(container: AwilixContainer): void {
  container.register({
    chatRepository: asClass(ChatRepository).scoped(),
    chatService: asClass(ChatService).scoped(),
    chatController: asClass(ChatController).scoped()
  })
}
