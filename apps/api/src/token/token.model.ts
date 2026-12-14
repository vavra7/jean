import { model, Schema } from "mongoose"

export const tokenSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    value: { type: String, required: true }
  },
  { timestamps: true, collection: "tokens" }
)

tokenSchema.index({ name: 1 }, { unique: true })

export const TokenModel = model("Token", tokenSchema)
