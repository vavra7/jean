import type { InferSchemaType } from "mongoose"
import type { z } from "zod"
import type { AiProviderKind } from "./ai-provider.enums.js"
import type { aiProviderSchema } from "./ai-provider.model.js"
import { aiProviderSchemas } from "./ai-provider.schemas.js"

// Data transfer objects

export interface AiProviderDto {
  id: string
  name: string
  kind: AiProviderKind
  baseUrl: string
  secretId: string | null
  modelId: string
}

export interface AiProviderPingDto {
  ok: boolean
  latencyMs: number
  error: string | null
}

export type AiProviderCreateDto = z.infer<typeof aiProviderSchemas.create>

export type AiProviderParams = z.infer<typeof aiProviderSchemas.idParams>

export type AiProviderUpdateDto = z.infer<typeof aiProviderSchemas.update>

// Domain objects

export interface AiProvider {
  id: string
  name: string
  kind: AiProviderKind
  baseUrl: string
  secretId: string | null
  modelId: string
}

export interface AiProviderCreate {
  id?: string
  name: string
  kind: AiProviderKind
  baseUrl: string
  secretId: string | null
  modelId: string
}

export interface AiProviderUpdate {
  name: string
  kind: AiProviderKind
  baseUrl: string
  secretId: string | null
  modelId: string
}

// Mongoose document

export type AiProviderDoc = InferSchemaType<typeof aiProviderSchema>
