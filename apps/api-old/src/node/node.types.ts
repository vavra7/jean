import type { InferSchemaType } from "mongoose"
import type { z } from "zod"
import type { NodeType } from "./node.enums.js"
import type { nodeSchema } from "./node.model.js"
import { nodeSchemas } from "./node.schemas.js"

// Data transfer objects

export interface NodeDto {
  id: string
  type: NodeType
  name: string
  description: string | null
  properties: Record<string, unknown>
  aliases: string[]
  createdAt: string
  updatedAt: string
}

export type NodeCreateDto = z.infer<typeof nodeSchemas.create>

export type NodeIdParams = z.infer<typeof nodeSchemas.idParams>

export type NodeUpdateDto = z.infer<typeof nodeSchemas.update>

// Domain objects

export interface Node {
  id: string
  type: NodeType
  name: string
  description: string | null
  properties: Record<string, unknown>
  aliases: string[]
  createdAt: Date
  updatedAt: Date
}

export interface NodeCreate {
  type: NodeType
  name: string
  description: string | null
  properties: Record<string, unknown>
  aliases: string[]
}

export type NodeUpdate = NodeCreate

// Mongoose document

export type NodeDoc = InferSchemaType<typeof nodeSchema>
