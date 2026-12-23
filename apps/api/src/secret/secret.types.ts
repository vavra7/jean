import type { InferSchemaType } from "mongoose"
import type { z } from "zod"
import type { secretSchema } from "./secret.model.js"
import { secretSchemas } from "./secret.schemas.js"

// Data transfer objects

export interface SecretDto {
  id: string
  name: string
  value: string
  createdAt: string
  updatedAt: string
}

export type SecretCreateDto = z.infer<typeof secretSchemas.create>

export type SecretIdParams = z.infer<typeof secretSchemas.idParams>

export type SecretUpdateDto = z.infer<typeof secretSchemas.update>

// Domain objects

export interface Secret {
  id: string
  name: string
  value: string
  createdAt: Date
  updatedAt: Date
}

export interface SecretCreate {
  name: string
  value: string
}

export type SecretUpdate = SecretCreate

// Mongoose document

export type SecretDoc = InferSchemaType<typeof secretSchema>
