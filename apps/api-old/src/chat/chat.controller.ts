import type { WebSocket } from "@fastify/websocket"
import { z } from "zod"
import { chatSchemas } from "./chat.schemas.js"
import type { ChatService } from "./chat.service.js"

type ChatFrame = z.infer<typeof chatSchemas.send>

export class ChatController {
  private readonly chatService: ChatService

  constructor({ chatService }: { chatService: ChatService }) {
    this.chatService = chatService
  }

  public send(socket: WebSocket): void {
    socket.on("message", async data => {
      let frame: ChatFrame
      try {
        frame = chatSchemas.send.parse(JSON.parse(data.toString()))
      } catch (error) {
        socket.send(
          JSON.stringify({
            type: "error",
            message: this.getErrorMessage(error)
          })
        )
        return
      }
      try {
        for await (const chunk of this.chatService.send(frame)) {
          socket.send(
            JSON.stringify({
              type: "token",
              text: chunk.text,
              sessionId: chunk.sessionId
            })
          )
        }
        socket.send(JSON.stringify({ type: "done" }))
      } catch (error) {
        socket.send(
          JSON.stringify({
            type: "error",
            message: this.getErrorMessage(error)
          })
        )
      }
    })
  }

  private getErrorMessage(error: unknown): string {
    return error instanceof Error ? error.message : String(error)
  }
}
