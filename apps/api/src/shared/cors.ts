import corsPlugin from "@fastify/cors"
import { config } from "./config.js"

export { corsPlugin }
export const corsOptions = { origin: [config.uiOrigin] }
