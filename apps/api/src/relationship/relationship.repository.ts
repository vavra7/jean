import type { HydratedDocument } from "mongoose"
import { RelationshipModel } from "./relationship.model.js"
import type {
  Relationship,
  RelationshipCreate,
  RelationshipDoc,
  RelationshipUpdate
} from "./relationship.types.js"

export class RelationshipRepository {
  public async create(data: RelationshipCreate): Promise<Relationship> {
    const doc = await RelationshipModel.create(data)
    return this.toDomainObj(doc)
  }

  public async findAll(): Promise<Relationship[]> {
    const docs = await RelationshipModel.find().sort({ createdAt: -1 }).exec()
    return docs.map(doc => this.toDomainObj(doc))
  }

  public async findById(id: string): Promise<Relationship | null> {
    const doc = await RelationshipModel.findById(id).exec()
    if (!doc) {
      return null
    }
    return this.toDomainObj(doc)
  }

  public async updateById(
    id: string,
    data: RelationshipUpdate
  ): Promise<Relationship | null> {
    const doc = await RelationshipModel.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true
    }).exec()
    if (!doc) {
      return null
    }
    return this.toDomainObj(doc)
  }

  public async deleteById(id: string): Promise<Relationship | null> {
    const doc = await RelationshipModel.findByIdAndDelete(id).exec()
    if (!doc) {
      return null
    }
    return this.toDomainObj(doc)
  }

  public async deleteByEntityId(entityId: string): Promise<void> {
    await RelationshipModel.deleteMany({
      $or: [{ fromEntityId: entityId }, { toEntityId: entityId }]
    }).exec()
  }

  private toDomainObj(doc: HydratedDocument<RelationshipDoc>): Relationship {
    return {
      id: doc._id.toString(),
      fromEntityId: doc.fromEntityId.toString(),
      relation: doc.relation,
      toEntityId: doc.toEntityId.toString(),
      properties: doc.properties,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt
    }
  }
}
