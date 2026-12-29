import { z } from "zod"

const embeddingSearchSchema = z.object({
  query: z.string().min(1),
  limit: z.number().int().min(1).max(50)
})

export const embeddingSchemas = {
  search: embeddingSearchSchema
}
