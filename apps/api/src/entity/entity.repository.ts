import type { HydratedDocument } from "mongoose"
import { EntityModel } from "./entity.model.js"
import type {
  Entity,
  EntityCreate,
  EntityDoc,
  EntityUpdate
} from "./entity.types.js"

export class EntityRepository {
  public async create(data: EntityCreate): Promise<Entity> {
    const doc = await EntityModel.create(data)
    return this.toDomainObj(doc)
  }

  public async findAll(): Promise<Entity[]> {
    const docs = await EntityModel.find().sort({ createdAt: -1 }).exec()
    return docs.map(doc => this.toDomainObj(doc))
  }

  public async findById(id: string): Promise<Entity | null> {
    const doc = await EntityModel.findById(id).exec()
    if (!doc) {
      return null
    }
    return this.toDomainObj(doc)
  }

  public async findExistingIds(ids: string[]): Promise<string[]> {
    const docs = await EntityModel.find({ _id: { $in: ids } })
      .select("_id")
      .exec()
    return docs.map(doc => doc._id.toString())
  }

  public async updateById(
    id: string,
    data: EntityUpdate
  ): Promise<Entity | null> {
    const doc = await EntityModel.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true
    }).exec()
    if (!doc) {
      return null
    }
    return this.toDomainObj(doc)
  }

  public async deleteById(id: string): Promise<Entity | null> {
    const doc = await EntityModel.findByIdAndDelete(id).exec()
    if (!doc) {
      return null
    }
    return this.toDomainObj(doc)
  }

  private toDomainObj(doc: HydratedDocument<EntityDoc>): Entity {
    return {
      id: doc._id.toString(),
      type: doc.type,
      name: doc.name,
      description: doc.description ?? null,
      properties: doc.properties,
      aliases: doc.aliases,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt
    }
  }
}
