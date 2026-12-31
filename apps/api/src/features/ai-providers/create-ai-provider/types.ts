import type { z } from "zod"
import type { createAiProviderSchema } from "./validations.js"

export type CreateAiProviderInput = z.infer<typeof createAiProviderSchema>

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
