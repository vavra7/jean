import { isObjectIdOrHexString } from "mongoose"
import { z } from "zod"

export const deleteAiProviderParamsSchema = z.object({
  id: z.string().refine(id => isObjectIdOrHexString(id), {
    message: "Invalid ObjectId"
  })
})
