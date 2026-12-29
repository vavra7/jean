import { z } from "zod"

export const deleteAiProviderParamsSchema = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{24}$/, "id must be a valid ObjectId")
})
