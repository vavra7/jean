import { isObjectIdOrHexString } from "mongoose"
import { z } from "zod"

export const updateSecretParamsSchema = z.object({
  id: z.string().refine(id => isObjectIdOrHexString(id), {
    message: "Invalid ObjectId"
  })
})

export const updateSecretBodySchema = z.object({
  name: z.string(),
  value: z.string()
})
