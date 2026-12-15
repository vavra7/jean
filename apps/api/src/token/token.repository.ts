import type { HydratedDocument } from "mongoose"
import { TokenModel } from "./token.model.js"
import type {
  Token,
  TokenCreate,
  TokenDoc,
  TokenUpdate
} from "./token.types.js"

export class TokenRepository {
  public async create(data: TokenCreate): Promise<Token> {
    const doc = await TokenModel.create(data)
    return this.toDomainObj(doc)
  }

  public async findAll(): Promise<Token[]> {
    const docs = await TokenModel.find().sort({ createdAt: -1 }).exec()
    return docs.map(doc => this.toDomainObj(doc))
  }

  public async findById(id: string): Promise<Token | null> {
    const doc = await TokenModel.findById(id).exec()
    if (!doc) {
      return null
    }
    return this.toDomainObj(doc)
  }

  public async findByName(name: string): Promise<Token | null> {
    const doc = await TokenModel.findOne({ name }).exec()
    if (!doc) {
      return null
    }
    return this.toDomainObj(doc)
  }

  public async updateById(
    id: string,
    data: TokenUpdate
  ): Promise<Token | null> {
    const doc = await TokenModel.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true
    }).exec()
    if (!doc) {
      return null
    }
    return this.toDomainObj(doc)
  }

  public async upsert(data: TokenUpdate): Promise<Token> {
    const doc = await TokenModel.findOneAndUpdate({ name: data.name }, data, {
      upsert: true,
      new: true,
      runValidators: true
    }).exec()
    return this.toDomainObj(doc)
  }

  public async deleteById(id: string): Promise<Token | null> {
    const doc = await TokenModel.findByIdAndDelete(id).exec()
    if (!doc) {
      return null
    }
    return this.toDomainObj(doc)
  }

  private toDomainObj(doc: HydratedDocument<TokenDoc>): Token {
    return {
      id: doc._id.toString(),
      name: doc.name,
      value: doc.value,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt
    }
  }
}
