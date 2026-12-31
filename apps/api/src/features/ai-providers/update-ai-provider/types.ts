import type { z } from "zod"
import type { updateAiProviderBodySchema } from "./validations.js"

export type UpdateAiProviderInput = z.infer<typeof updateAiProviderBodySchema>

export type AiProvider = {
  id: string
  providerName: string
  modelName: string
  baseUrl: string
  modelId: string
  secretId: string | null
  createdAt: string
  updatedAt: string
}
