import "dotenv/config";
import { asValue, type AwilixContainer } from "awilix";
import { configSchemas } from "./config.schemas.js";

export const config = Object.freeze(configSchemas.env.parse(process.env));

export type Config = typeof config;

export function registerConfig(container: AwilixContainer): void {
  container.register({ config: asValue(config) });
}
