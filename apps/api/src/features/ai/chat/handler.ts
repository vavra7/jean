import type { WebSocket } from "@fastify/websocket"
import { createChatSession } from "./chat.js"
import type { OutboundFrame } from "./types.js"
import { inboundFrameSchema } from "./validations.js"

export function chatHandler(socket: WebSocket): void {
  const session = createChatSession()
  const controller = new AbortController()

  const send = (frame: OutboundFrame): void => {
    try {
      socket.send(JSON.stringify(frame))
    } catch {
      // the socket is gone, the frame has nowhere to go
    }
  }

  async function handle(data: Buffer): Promise<void> {
    try {
      const frame = inboundFrameSchema.parse(JSON.parse(data.toString()))
      if (frame.type === "mode") {
        await session.setMode(frame.providerId)
        send({ type: "mode", providerId: frame.providerId })
        return
      }
      const stream = session.stream(frame.messages, controller.signal)
      for await (const text of stream) {
        send({ type: "token", text })
      }
      send({ type: "done" })
    } catch (error) {
      send({
        type: "error",
        message: error instanceof Error ? error.message : "chat failed"
      })
    }
  }

  socket.on("message", (data: Buffer) => {
    if (session.isStreaming) return
    void handle(data)
  })

  socket.on("close", () => {
    session.abort()
  })

  socket.on("error", () => {
    session.abort()
  })
}
