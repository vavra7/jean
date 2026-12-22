import mongoose from "mongoose"
import { z } from "zod"

const fileIdParamsSchema = z.object({
  id: z.string().refine(id => mongoose.isObjectIdOrHexString(id), {
    message: "Invalid MongoDB ObjectId"
  })
})

export const fileSchemas = {
  idParams: fileIdParamsSchema
}
