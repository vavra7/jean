import type { HydratedDocument } from "mongoose"
import { SecretModel } from "./secret.model.js"
import type {
  Secret,
  SecretCreate,
  SecretDoc,
  SecretUpdate
} from "./secret.types.js"

export class SecretRepository {
  public async create(data: SecretCreate): Promise<Secret> {
    const doc = await SecretModel.create(data)
    return this.toDomainObj(doc)
  }

  public async findAll(): Promise<Secret[]> {
    const docs = await SecretModel.find().sort({ createdAt: -1 }).exec()
    return docs.map(doc => this.toDomainObj(doc))
  }

  public async findById(id: string): Promise<Secret | null> {
    const doc = await SecretModel.findById(id).exec()
    if (!doc) {
      return null
    }
    return this.toDomainObj(doc)
  }

  public async findByName(name: string): Promise<Secret | null> {
    const doc = await SecretModel.findOne({ name }).exec()
    if (!doc) {
      return null
    }
    return this.toDomainObj(doc)
  }

  public async updateById(
    id: string,
    data: SecretUpdate
  ): Promise<Secret | null> {
    const doc = await SecretModel.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true
    }).exec()
    if (!doc) {
      return null
    }
    return this.toDomainObj(doc)
  }

  public async upsert(data: SecretUpdate): Promise<Secret> {
    const doc = await SecretModel.findOneAndUpdate({ name: data.name }, data, {
      upsert: true,
      new: true,
      runValidators: true
    }).exec()
    return this.toDomainObj(doc)
  }

  public async deleteById(id: string): Promise<Secret | null> {
    const doc = await SecretModel.findByIdAndDelete(id).exec()
    if (!doc) {
      return null
    }
    return this.toDomainObj(doc)
  }

  private toDomainObj(doc: HydratedDocument<SecretDoc>): Secret {
    return {
      id: doc._id.toString(),
      name: doc.name,
      value: doc.value,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt
    }
  }
}
