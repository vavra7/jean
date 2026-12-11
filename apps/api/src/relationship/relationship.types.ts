import type { z } from "zod"
import type { RelationEnum } from "./relationship.enums.js"
import { relationshipSchemas } from "./relationship.schemas.js"

export interface RelationshipDto {
  id: string
  from: string
  relation: RelationEnum
  to: string
  properties: Record<string, unknown>
  createdAt: string
  updatedAt: string
}

export type RelationshipCreateDto = z.infer<typeof relationshipSchemas.create>

export type RelationshipIdParams = z.infer<typeof relationshipSchemas.idParams>

export type RelationshipUpdateDto = z.infer<typeof relationshipSchemas.update>

export interface Relationship {
  id: string
  from: string
  relation: RelationEnum
  to: string
  properties: Record<string, unknown>
  createdAt: Date
  updatedAt: Date
}

export interface RelationshipCreate {
  from: string
  relation: RelationEnum
  to: string
  properties: Record<string, unknown>
}

export type RelationshipUpdate = RelationshipCreate
