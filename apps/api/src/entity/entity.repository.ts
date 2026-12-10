import { HydratedDocument } from "mongoose";
import { EntityModel } from "./entity.model.js";
import type { Entity, EntityCreate, EntityUpdate } from "./entity.types.js";

export class EntityRepository {
  private toDomain(doc: HydratedDocument<Entity>): Entity {
    return {
      id: doc._id.toString(),
      type: doc.type,
      name: doc.name,
      description: doc.description ?? null,
      properties: (doc.properties as Record<string, unknown>) ?? {},
      aliases: doc.aliases ?? [],
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
    };
  }

  public async create(data: EntityCreate): Promise<Entity> {
    const doc = await EntityModel.create(data);
    return this.toDomain(doc);
  }

  public async findAll(): Promise<Entity[]> {
    const docs = await EntityModel.find().sort({ createdAt: -1 }).exec();
    return docs.map((doc) => this.toDomain(doc));
  }

  public async findById(id: string): Promise<Entity | null> {
    const doc = await EntityModel.findById(id).exec();
    if (!doc) {
      return null;
    }
    return this.toDomain(doc);
  }

  public async updateById(
    id: string,
    data: EntityUpdate,
  ): Promise<Entity | null> {
    const doc = await EntityModel.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    }).exec();
    if (!doc) {
      return null;
    }
    return this.toDomain(doc);
  }

  public async deleteById(id: string): Promise<Entity | null> {
    const doc = await EntityModel.findByIdAndDelete(id).exec();
    if (!doc) {
      return null;
    }
    return this.toDomain(doc);
  }
}
