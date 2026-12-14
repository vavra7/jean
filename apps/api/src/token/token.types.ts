import type { InferSchemaType } from "mongoose"
import type { z } from "zod"
import type { tokenSchema } from "./token.model.js"
import { tokenSchemas } from "./token.schemas.js"

// Data transfer objects

export interface TokenDto {
  id: string
  name: string
  value: string
  createdAt: string
  updatedAt: string
}

export type TokenCreateDto = z.infer<typeof tokenSchemas.create>

export type TokenIdParams = z.infer<typeof tokenSchemas.idParams>

export type TokenUpdateDto = z.infer<typeof tokenSchemas.update>

// Domain objects

export interface Token {
  id: string
  name: string
  value: string
  createdAt: Date
  updatedAt: Date
}

export interface TokenCreate {
  name: string
  value: string
}

export type TokenUpdate = TokenCreate

// Mongoose document

export type TokenDoc = InferSchemaType<typeof tokenSchema>
