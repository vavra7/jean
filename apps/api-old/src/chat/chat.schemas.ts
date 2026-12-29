import { z } from "zod"

const chatSendSchema = z.object({
  sessionId: z.string().nullable(),
  message: z.string().min(1),
  providerId: z.string().min(1)
})

export const chatSchemas = {
  send: chatSendSchema
}
