import type { z } from "zod"
import type { updateSecretBodySchema } from "./validations.js"

export type UpdateSecretInput = z.infer<typeof updateSecretBodySchema>

export type Secret = {
  id: string
  name: string
  value: string
  createdAt: string
  updatedAt: string
}
