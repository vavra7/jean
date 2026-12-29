import { model, Schema } from "mongoose"
import { AiProviderKind } from "./ai-provider.enums.js"

export const aiProviderSchema = new Schema(
  {
    name: { type: String, required: true },
    kind: {
      type: String,
      required: true,
      enum: Object.values(AiProviderKind)
    },
    baseUrl: { type: String, required: true },
    secretId: { type: Schema.Types.ObjectId, ref: "Secret" },
    modelId: { type: String, required: true }
  },
  { timestamps: true, collection: "aiProviders" }
)

export const AiProviderModel = model("AiProvider", aiProviderSchema)
