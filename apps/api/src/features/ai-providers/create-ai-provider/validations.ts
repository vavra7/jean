import { z } from "zod"

export const createAiProviderSchema = z.object({
  providerName: z.string(),
  modelName: z.string(),
  baseUrl: z.string(),
  apiKey: z.string(),
  modelId: z.string()
})

export type CreateAiProviderInput = z.infer<typeof createAiProviderSchema>
