import mongoose from "mongoose"
import { z } from "zod"

const aiProviderCreateSchema = z.object({
  name: z.string().min(1).trim(),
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
