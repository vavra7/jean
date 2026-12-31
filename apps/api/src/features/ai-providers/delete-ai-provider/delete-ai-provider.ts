import { AiProviderModel } from "../../../shared/models/ai-provider-model.js"

export async function deleteAiProvider(id: string): Promise<void> {
  const aiProvider = await AiProviderModel.findById(id)
  if (!aiProvider) {
    throw Object.assign(new Error("Ai provider not found"), {
      statusCode: 404
    })
  }
  await AiProviderModel.deleteOne({ _id: aiProvider._id })
}
