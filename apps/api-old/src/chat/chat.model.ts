import { model, Schema } from "mongoose"
import { MessageRole } from "./chat.enums.js"

export const chatSchema = new Schema(
  {
    messages: [
      {
        role: {
          type: String,
          required: true,
          enum: Object.values(MessageRole)
        },
        content: { type: String, required: true },
        createdAt: { type: Date, required: true }
      }
    ]
  },
  { timestamps: true, collection: "chats" }
)

export const ChatModel = model("Chat", chatSchema)
