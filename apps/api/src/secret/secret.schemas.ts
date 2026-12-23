import mongoose from "mongoose"
import { z } from "zod"

const secretCreateSchema = z.object({
  name: z.string().min(1).trim(),
  value: z.string().min(1)
})

const secretIdParamsSchema = z.object({
  id: z.string().refine(id => mongoose.isObjectIdOrHexString(id), {
    message: "Invalid MongoDB ObjectId"
  })
})

const secretUpdateSchema = secretCreateSchema

export const secretSchemas = {
  create: secretCreateSchema,
  idParams: secretIdParamsSchema,
  update: secretUpdateSchema
}
