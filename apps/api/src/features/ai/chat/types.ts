import type { z } from "zod"
import type {
  inboundFrameSchema,
  messageFrameSchema,
  modeFrameSchema
} from "./validations.js"

export type InboundFrame = z.infer<typeof inboundFrameSchema>
export type ModeFrame = z.infer<typeof modeFrameSchema>
export type MessageFrame = z.infer<typeof messageFrameSchema>
export type ChatMessages = MessageFrame["messages"]

export type OutboundFrame =
  | { type: "token"; text: string }
  | { type: "done" }
  | { type: "mode"; providerId: string }
  | { type: "error"; message: string }
