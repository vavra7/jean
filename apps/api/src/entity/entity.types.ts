import type { InferSchemaType } from "mongoose"
import type { z } from "zod"
import type { EntityType } from "./entity.enums.js"
import type { entitySchema } from "./entity.model.js"
import { entitySchemas } from "./entity.schemas.js"

// Data transfer objects

export interface EntityDto {
  id: string
  type: EntityType
  name: string
  description: string | null
  properties: Record<string, unknown>
  aliases: string[]
  createdAt: string
  updatedAt: string
}

export type EntityCreateDto = z.infer<typeof entitySchemas.create>

export type EntityIdParams = z.infer<typeof entitySchemas.idParams>

export type EntityUpdateDto = z.infer<typeof entitySchemas.update>

// Domain objects

export interface Entity {
  id: string
  type: EntityType
  name: string
  description: string | null
  properties: Record<string, unknown>
  aliases: string[]
  createdAt: Date
  updatedAt: Date
}

export interface EntityCreate {
  type: EntityType
  name: string
  description: string | null
  properties: Record<string, unknown>
  aliases: string[]
}

export type EntityUpdate = EntityCreate

// Mongoose document

export type EntityDoc = InferSchemaType<typeof entitySchema>
