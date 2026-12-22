import mongoose from "mongoose"
import { z } from "zod"
import { NodeType } from "./node.enums.js"

const nodeCreateSchema = z.object({
  type: z.enum(NodeType),
  name: z.string().min(1).trim(),
  description: z.string().nullable(),
  properties: z.record(z.string(), z.unknown()),
  aliases: z.array(z.string().trim())
})

const nodeIdParamsSchema = z.object({
  id: z.string().refine(id => mongoose.isObjectIdOrHexString(id), {
    message: "Invalid MongoDB ObjectId"
  })
})

const nodeUpdateSchema = nodeCreateSchema

export const nodeSchemas = {
  create: nodeCreateSchema,
  idParams: nodeIdParamsSchema,
  update: nodeUpdateSchema
}
