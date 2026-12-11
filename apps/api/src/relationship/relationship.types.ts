import type { InferSchemaType } from "mongoose"
import type { z } from "zod"
import type { RelationEnum } from "./relationship.enums.js"
import type { relationshipSchema } from "./relationship.model.js"
import { relationshipSchemas } from "./relationship.schemas.js"

// Data transfer objects

export interface RelationshipDto {
  id: string
  fromEntityId: string
  relation: RelationEnum
  toEntityId: string
  properties: Record<string, unknown>
  createdAt: string
  updatedAt: string
}

export type RelationshipCreateDto = z.infer<typeof relationshipSchemas.create>

export type RelationshipIdParams = z.infer<typeof relationshipSchemas.idParams>

export type RelationshipUpdateDto = z.infer<typeof relationshipSchemas.update>

// Domain objects

export interface Relationship {
  id: string
  fromEntityId: string
  relation: RelationEnum
  toEntityId: string
  properties: Record<string, unknown>
  createdAt: Date
  updatedAt: Date
}

export interface RelationshipCreate {
  fromEntityId: string
  relation: RelationEnum
  toEntityId: string
  properties: Record<string, unknown>
}

export type RelationshipUpdate = RelationshipCreate

// Mongoose document

export type RelationshipDoc = InferSchemaType<typeof relationshipSchema>
