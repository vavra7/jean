import type { HydratedDocument } from "mongoose"
import type { MessageRole } from "./chat.enums.js"
import { ChatModel } from "./chat.model.js"
import type { Chat, ChatCreate, ChatDoc, ChatMessage } from "./chat.types.js"

export class ChatRepository {
  public async create(data: ChatCreate): Promise<Chat> {
    const doc = await ChatModel.create(data)
    return this.toDomainObj(doc)
  }

  public async findById(id: string): Promise<Chat | null> {
    const doc = await ChatModel.findById(id).exec()
    if (!doc) {
      return null
    }
    return this.toDomainObj(doc)
  }

  public async updateMessagesById(
    id: string,
    messages: ChatMessage[]
  ): Promise<Chat | null> {
    const doc = await ChatModel.findByIdAndUpdate(
      id,
      { $set: { messages } },
      { new: true }
    ).exec()
    if (!doc) {
      return null
    }
    return this.toDomainObj(doc)
  }

  private toDomainObj(doc: HydratedDocument<ChatDoc>): Chat {
    return {
      id: doc._id.toString(),
      messages: doc.messages.map(message => ({
        role: message.role as MessageRole,
        content: message.content,
        createdAt: message.createdAt
      })),
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt
    }
  }
}
