import { model, Schema } from "mongoose"

export const secretSchema = new Schema(
  {
    name: { type: String, required: true },
    value: { type: String, required: true }
  },
  { timestamps: true, collection: "secrets" }
)

secretSchema.index({ name: 1 }, { unique: true })

export const SecretModel = model("Secret", secretSchema)
