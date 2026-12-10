import type { EntityType } from "./entity.enums.js"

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

export interface EntityCreateDto {
  type: EntityType
  name: string
  description?: string | null
  properties?: Record<string, unknown>
  aliases?: string[]
}

export type EntityUpdateDto = EntityCreateDto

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
  description?: string | null
  properties?: Record<string, unknown>
  aliases?: string[]
}

export type EntityUpdate = EntityCreate
