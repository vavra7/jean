import "dotenv/config";
import { asValue, type AwilixContainer } from "awilix";
import { configSchema } from "./config.schema.js";

export const config = Object.freeze(configSchema.env.parse(process.env));

export type Config = typeof config;

export function registerConfig(container: AwilixContainer): void {
  container.register({ config: asValue(config) });
}
