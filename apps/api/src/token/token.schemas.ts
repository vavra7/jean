import mongoose from "mongoose"
import { z } from "zod"

const tokenCreateSchema = z.object({
  name: z.string().min(1).trim(),
  value: z.string().min(1)
})

const tokenIdParamsSchema = z.object({
  id: z.string().refine(id => mongoose.isObjectIdOrHexString(id), {
    message: "Invalid MongoDB ObjectId"
  })
})

const tokenUpdateSchema = tokenCreateSchema

export const tokenSchemas = {
  create: tokenCreateSchema,
  idParams: tokenIdParamsSchema,
  update: tokenUpdateSchema
}
