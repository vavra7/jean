import { z } from "zod"

export const handleCallbackSchema = z.object({
  code: z.string()
})
