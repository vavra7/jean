import { z } from "zod"

export const createAiProviderSchema = z.object({
  name: z.string(),
  baseUrl: z.string(),
  apiKey: z.string(),
  modelId: z.string()
})

export type CreateAiProviderInput = z.infer<typeof createAiProviderSchema>
