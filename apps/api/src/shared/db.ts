import { connect } from "mongoose"

export async function connectDb(): Promise<void> {
  const mongoUrl = process.env.MONGO_URL
  if (!mongoUrl) {
    throw new Error("MONGO_URL is not set")
  }
  await connect(mongoUrl)
}
