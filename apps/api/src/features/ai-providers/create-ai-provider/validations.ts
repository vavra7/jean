import { isObjectIdOrHexString } from "mongoose"
import { z } from "zod"

export const createAiProviderSchema = z.object({
  providerName: z.string(),
  modelName: z.string(),
  baseUrl: z.string(),
  secretId: z
    .string()
    .refine(id => isObjectIdOrHexString(id), {
      message: "Invalid ObjectId"
    })
    .nullable(),
  modelId: z.string()
})
