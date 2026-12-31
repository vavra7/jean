import type { z } from "zod"
import type { handleCallbackSchema } from "./validations.js"

export type HandleCallbackInput = z.infer<typeof handleCallbackSchema>
