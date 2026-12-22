import type { HydratedDocument } from "mongoose"
import { NodeModel } from "./node.model.js"
import type { Node, NodeCreate, NodeDoc, NodeUpdate } from "./node.types.js"

export class NodeRepository {
  public async create(data: NodeCreate): Promise<Node> {
    const doc = await NodeModel.create(data)
    return this.toDomainObj(doc)
  }

  public async findAll(): Promise<Node[]> {
    const docs = await NodeModel.find().sort({ createdAt: -1 }).exec()
    return docs.map(doc => this.toDomainObj(doc))
  }

  public async findById(id: string): Promise<Node | null> {
    const doc = await NodeModel.findById(id).exec()
    if (!doc) {
      return null
    }
    return this.toDomainObj(doc)
  }

  public async findByIds(ids: string[]): Promise<Node[]> {
    const docs = await NodeModel.find({ _id: { $in: ids } }).exec()
    return docs.map(doc => this.toDomainObj(doc))
  }

  public async updateById(id: string, data: NodeUpdate): Promise<Node | null> {
    const doc = await NodeModel.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true
    }).exec()
    if (!doc) {
      return null
    }
    return this.toDomainObj(doc)
  }

  public async deleteById(id: string): Promise<Node | null> {
    const doc = await NodeModel.findByIdAndDelete(id).exec()
    if (!doc) {
      return null
    }
    return this.toDomainObj(doc)
  }

  private toDomainObj(doc: HydratedDocument<NodeDoc>): Node {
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
