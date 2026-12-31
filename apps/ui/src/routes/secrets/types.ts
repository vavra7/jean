export type Secret = {
  id: string
  name: string
  value: string
  createdAt: string
  updatedAt: string
}

export type SecretFormInput = {
  name: string
  value: string
}
