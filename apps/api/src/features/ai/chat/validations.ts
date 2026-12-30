import { z } from "zod"

export const modeFrameSchema = z.object({
  type: z.literal("mode"),
  providerId: z.string()
})

export const messageFrameSchema = z.object({
  type: z.literal("message"),
  messages: z.array(
    z.object({
      role: z.enum(["system", "user", "assistant"]),
      content: z.string().min(1)
    })
  )
})

export const inboundFrameSchema = z.discriminatedUnion("type", [
  modeFrameSchema,
  messageFrameSchema
])
