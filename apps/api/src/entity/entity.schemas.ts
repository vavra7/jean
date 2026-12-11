import mongoose from "mongoose"
import { z } from "zod"
import { EntityType } from "./entity.enums.js"

const entityCreateSchema = z.object({
  type: z.enum(EntityType),
  name: z.string().min(1).trim(),
  description: z.string().nullable(),
  properties: z.record(z.string(), z.unknown()),
  aliases: z.array(z.string().trim())
})

const entityIdParamsSchema = z.object({
  id: z.string().refine(id => mongoose.isObjectIdOrHexString(id), {
    message: "Invalid MongoDB ObjectId"
  })
})

const entityUpdateSchema = entityCreateSchema

export const entitySchemas = {
  create: entityCreateSchema,
  idParams: entityIdParamsSchema,
  update: entityUpdateSchema
}
