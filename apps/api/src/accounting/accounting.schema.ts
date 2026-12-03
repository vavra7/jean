import { Type } from "@sinclair/typebox"

export const CreateAccountingBodySchema = Type.Object({
  files: Type.Union([Type.String(), Type.Array(Type.String())]),
})
