import type { HydratedDocument } from "mongoose"
import { AiProviderModel } from "./ai-provider.model.js"
import type {
  AiProvider,
  AiProviderCreate,
  AiProviderDoc,
  AiProviderUpdate
} from "./ai-provider.types.js"

export class AiProviderRepository {
  public async create(data: AiProviderCreate): Promise<AiProvider> {
    const { id, ...rest } = data
    const doc = await AiProviderModel.create({ _id: id, ...rest })
    return this.toDomainObj(doc)
  }

  public async findAll(): Promise<AiProvider[]> {
    const docs = await AiProviderModel.find().sort({ createdAt: -1 }).exec()
    return docs.map(doc => this.toDomainObj(doc))
  }

  public async findById(id: string): Promise<AiProvider | null> {
    const doc = await AiProviderModel.findById(id).exec()
    if (!doc) {
      return null
    }
    return this.toDomainObj(doc)
  }

  public async updateById(
    id: string,
    data: AiProviderUpdate
  ): Promise<AiProvider | null> {
    const doc = await AiProviderModel.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true
    }).exec()
    if (!doc) {
      return null
    }
    return this.toDomainObj(doc)
  }

  public async deleteById(id: string): Promise<AiProvider | null> {
    const doc = await AiProviderModel.findByIdAndDelete(id).exec()
    if (!doc) {
      return null
    }
    return this.toDomainObj(doc)
  }

  private toDomainObj(doc: HydratedDocument<AiProviderDoc>): AiProvider {
    return {
      id: doc._id.toString(),
      name: doc.name,
      kind: doc.kind,
      baseUrl: doc.baseUrl,
      secretId: doc.secretId ? doc.secretId.toString() : null,
      modelId: doc.modelId
    }
  }
}
