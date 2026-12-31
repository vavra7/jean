import { z } from "zod"

export const createSecretSchema = z.object({
  name: z.string(),
  value: z.string()
})
