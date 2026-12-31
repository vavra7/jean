import type { z } from "zod"
import type { createSecretSchema } from "./validations.js"

export type CreateSecretInput = z.infer<typeof createSecretSchema>

export type Secret = {
  id: string
  name: string
  value: string
  createdAt: string
  updatedAt: string
}
