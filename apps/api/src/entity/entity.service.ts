import type { EntityRepository } from "./entity.repository.js";
import type { Entity, EntityCreate, EntityUpdate } from "./entity.types.js";

export class EntityService {
  private readonly entityRepository: EntityRepository;

  constructor({ entityRepository }: { entityRepository: EntityRepository }) {
    this.entityRepository = entityRepository;
  }

  public async create(data: EntityCreate): Promise<Entity> {
    return this.entityRepository.create(data);
  }

  public async findAll(): Promise<Entity[]> {
    return this.entityRepository.findAll();
  }

  public async findById(id: string): Promise<Entity | null> {
    return this.entityRepository.findById(id);
  }

  public async update(id: string, data: EntityUpdate): Promise<Entity | null> {
    return this.entityRepository.updateById(id, data);
  }

  public async delete(id: string): Promise<Entity | null> {
    return this.entityRepository.deleteById(id);
  }
}
