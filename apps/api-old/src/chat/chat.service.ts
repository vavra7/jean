import type { AiChatMessage, AiClientService } from "../ai-client/index.js"
import { MessageRole } from "./chat.enums.js"
import type { ChatRepository } from "./chat.repository.js"
import type {
  ChatMessage,
  ChatSendBody,
  ChatStreamChunk
} from "./chat.types.js"

export class ChatService {
  private readonly aiClientService: AiClientService
  private readonly chatRepository: ChatRepository

  constructor({
    aiClientService,
    chatRepository
  }: {
    aiClientService: AiClientService
    chatRepository: ChatRepository
  }) {
    this.aiClientService = aiClientService
    this.chatRepository = chatRepository
  }

  public async *send(body: ChatSendBody): AsyncGenerator<ChatStreamChunk> {
    const session = body.sessionId
      ? await this.chatRepository.findById(body.sessionId)
      : null
    if (body.sessionId && !session) {
      throw new Error(`Chat session with id ${body.sessionId} not found`)
    }
    const userMessage: ChatMessage = {
      role: MessageRole.User,
      content: body.message,
      createdAt: new Date()
    }
    const history = [...(session?.messages ?? []), userMessage]
    const chat = session
      ? await this.chatRepository.updateMessagesById(session.id, history)
      : await this.chatRepository.create({ messages: history })
    if (!chat) {
      throw new Error("Chat session not found")
    }
    const modelMessages: AiChatMessage[] = history.map(message => ({
      role: message.role === MessageRole.User ? "user" : "assistant",
      content: message.content
    }))
    let reply = ""
    for await (const text of this.aiClientService.stream(
      body.providerId,
      modelMessages
    )) {
      reply += text
      yield { sessionId: chat.id, text }
    }
    const assistantMessage: ChatMessage = {
      role: MessageRole.Assistant,
      content: reply,
      createdAt: new Date()
    }
    await this.chatRepository.updateMessagesById(chat.id, [
      ...history,
      assistantMessage
    ])
  }
}
