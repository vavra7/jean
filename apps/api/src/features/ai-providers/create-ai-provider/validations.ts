import { z } from "zod"

export const createAiProviderSchema = z.object({
  providerName: z.string(),
  modelName: z.string(),
  baseUrl: z.string(),
  apiKey: z.string().nullable(),
  modelId: z.string()
})

export type CreateAiProviderInput = z.infer<typeof createAiProviderSchema>
