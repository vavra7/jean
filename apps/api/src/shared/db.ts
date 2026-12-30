import { connect } from "mongoose"
import { config } from "./config.js"

export async function connectDb(): Promise<void> {
  await connect(config.mongoUrl)
}
