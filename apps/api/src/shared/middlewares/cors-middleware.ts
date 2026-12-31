import corsPlugin from "@fastify/cors"
import { config } from "../config.js"

export { corsPlugin as corsMiddleware }
export const corsMiddlewareOptions = { origin: [config.uiOrigin], methods: "*" }
