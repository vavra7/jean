export type AiProvider = {
  id: string
  providerName: string
  modelName: string
  baseUrl: string
  modelId: string
  secretId: string | null
  createdAt: string
  updatedAt: string
}

export type AiProviderFormInput = {
  providerName: string
  modelName: string
  baseUrl: string
  modelId: string
  secretId: string | null
}

export type Secret = {
  id: string
  name: string
  value: string
  createdAt: string
  updatedAt: string
}
