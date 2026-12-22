import mongoose from "mongoose"
import { z } from "zod"
import { RelationEnum } from "./relationship.enums.js"

const relationshipCreateSchema = z.object({
  fromNodeId: z.string().refine(id => mongoose.isObjectIdOrHexString(id), {
    message: "Invalid MongoDB ObjectId"
  }),
  relation: z.enum(RelationEnum),
  toNodeId: z.string().refine(id => mongoose.isObjectIdOrHexString(id), {
    message: "Invalid MongoDB ObjectId"
  }),
  properties: z.record(z.string(), z.unknown())
})

const relationshipIdParamsSchema = z.object({
  id: z.string().refine(id => mongoose.isObjectIdOrHexString(id), {
    message: "Invalid MongoDB ObjectId"
  })
})

const relationshipUpdateSchema = relationshipCreateSchema

export const relationshipSchemas = {
  create: relationshipCreateSchema,
  idParams: relationshipIdParamsSchema,
  update: relationshipUpdateSchema
}
