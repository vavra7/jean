import { z } from "zod"
import { EntityType } from "./entity.enums.js"

const entityPayloadSchema = z.object({
  type: z.enum(EntityType),
  name: z.string().min(1).trim(),
  description: z.string().nullable().optional(),
  properties: z.record(z.string(), z.unknown()).optional(),
  aliases: z.array(z.string().trim()).optional()
})

const entityIdParamsSchema = z.object({
  id: z.string().min(1)
})

export const entitySchemas = {
  payload: entityPayloadSchema,
  idParams: entityIdParamsSchema
}
