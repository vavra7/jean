import { model, Schema } from "mongoose"

export const aiProviderSchema = new Schema(
  {
    providerName: { type: String, required: true },
    modelName: { type: String, required: true },
    baseUrl: { type: String, required: true },
    secretId: { type: Schema.Types.ObjectId, ref: "Secret" },
    modelId: { type: String, required: true }
  },
  { timestamps: true, collection: "aiProviders" }
)

export const AiProviderModel = model("AiProvider", aiProviderSchema)
