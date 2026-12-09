import { Entity, type EntityDocument } from "./entity.schema.js";
import type {
  Entity as EntityDomain,
  EntityCreate,
  EntityUpdate,
} from "./entity.types.js";

export class EntityRepository {
  private toDomain(entity: EntityDocument): EntityDomain {
    return {
      id: entity._id.toString(),
      type: entity.type,
      name: entity.name,
      description: entity.description ?? null,
      properties: (entity.properties as Record<string, unknown>) ?? {},
      aliases: entity.aliases ?? [],
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    };
  }

  public async create(data: EntityCreate): Promise<EntityDomain> {
    const entity = await Entity.create(data);
    return this.toDomain(entity);
  }

  public async findAll(): Promise<EntityDomain[]> {
    const entities = await Entity.find().sort({ createdAt: -1 }).exec();
    return entities.map((entity) => this.toDomain(entity));
  }

  public async findById(id: string): Promise<EntityDomain | null> {
    const entity = await Entity.findById(id).exec();
    if (!entity) {
      return null;
    }
    return this.toDomain(entity);
  }

  public async updateById(
    id: string,
    data: EntityUpdate,
  ): Promise<EntityDomain | null> {
    const entity = await Entity.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    }).exec();
    if (!entity) {
      return null;
    }
    return this.toDomain(entity);
  }

  public async deleteById(id: string): Promise<EntityDomain | null> {
    const entity = await Entity.findByIdAndDelete(id).exec();
    if (!entity) {
      return null;
    }
    return this.toDomain(entity);
  }
}
