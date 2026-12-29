import mongoose from "mongoose"
import { z } from "zod"
import { AiProviderKind } from "./ai-provider.enums.js"

const aiProviderCreateSchema = z.object({
  name: z.string().min(1).trim(),
  kind: z.nativeEnum(AiProviderKind),
  baseUrl: z.string().min(1),
  apiKey: z.string().min(1),
  modelId: z.string().min(1)
})

const aiProviderIdParamsSchema = z.object({
  id: z.string().refine(id => mongoose.isObjectIdOrHexString(id), {
    message: "Invalid MongoDB ObjectId"
  })
})

const aiProviderUpdateSchema = z.object({
  name: z.string().min(1).trim(),
  kind: z.nativeEnum(AiProviderKind),
  baseUrl: z.string().min(1),
  secretId: z.string().refine(id => mongoose.isObjectIdOrHexString(id), {
    message: "Invalid MongoDB ObjectId"
  }),
  modelId: z.string().min(1)
})

export const aiProviderSchemas = {
  create: aiProviderCreateSchema,
  idParams: aiProviderIdParamsSchema,
  update: aiProviderUpdateSchema
}
