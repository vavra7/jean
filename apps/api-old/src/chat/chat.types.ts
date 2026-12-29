import type { InferSchemaType } from "mongoose"
import type { z } from "zod"
import type { MessageRole } from "./chat.enums.js"
import type { chatSchema } from "./chat.model.js"
import { chatSchemas } from "./chat.schemas.js"

// Data transfer objects

export type ChatSendBody = z.infer<typeof chatSchemas.send>

export interface ChatStreamChunk {
  sessionId: string
  text: string
}

// Domain objects

export interface ChatMessage {
  role: MessageRole
  content: string
  createdAt: Date
}

export interface Chat {
  id: string
  messages: ChatMessage[]
  createdAt: Date
  updatedAt: Date
}

export interface ChatCreate {
  messages: ChatMessage[]
}

// Mongoose document

export type ChatDoc = InferSchemaType<typeof chatSchema>
