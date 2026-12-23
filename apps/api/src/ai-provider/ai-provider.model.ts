import { model, Schema } from "mongoose"

export const aiProviderSchema = new Schema(
  {
    name: { type: String, required: true },
    baseUrl: { type: String, required: true },
    apiKey: { type: String },
    modelId: { type: String, required: true }
  },
  { timestamps: true, collection: "aiProviders" }
)

export const AiProviderModel = model("AiProvider", aiProviderSchema)
