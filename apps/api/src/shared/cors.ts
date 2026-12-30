import corsPlugin from "@fastify/cors"

const corsOrigin = process.env.UI_ORIGIN
if (!corsOrigin) {
  throw new Error("UI_ORIGIN is not set")
}

export { corsPlugin }
export const corsOptions = { origin: [corsOrigin] }
