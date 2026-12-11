import { z } from "zod"
import { RelationEnum } from "./relationship.enums.js"

const relationshipCreateSchema = z.object({
  fromEntityId: z.string().min(1),
  relation: z.enum(RelationEnum),
  toEntityId: z.string().min(1),
  properties: z.record(z.string(), z.unknown())
})

const relationshipIdParamsSchema = z.object({
  id: z.string().min(1)
})

const relationshipUpdateSchema = relationshipCreateSchema

export const relationshipSchemas = {
  create: relationshipCreateSchema,
  idParams: relationshipIdParamsSchema,
  update: relationshipUpdateSchema
}
