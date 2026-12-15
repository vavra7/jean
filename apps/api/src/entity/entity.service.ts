import type { RelationshipService } from "../relationship/relationship.service.js"
import type { EntityRepository } from "./entity.repository.js"
import type {
  Entity,
  EntityCreate,
  EntityDto,
  EntityUpdate
} from "./entity.types.js"

export class EntityService {
  private readonly entityRepository: EntityRepository
  private readonly relationshipService: RelationshipService

  constructor({
    entityRepository,
    relationshipService
  }: {
    entityRepository: EntityRepository
    relationshipService: RelationshipService
  }) {
    this.entityRepository = entityRepository
    this.relationshipService = relationshipService
  }

  public async create(data: EntityCreate): Promise<EntityDto> {
    const entity = await this.entityRepository.create(data)
    return this.toDto(entity)
  }

  public async findAll(): Promise<EntityDto[]> {
    const entities = await this.entityRepository.findAll()
    return entities.map(entity => this.toDto(entity))
  }

  public async findById(id: string): Promise<EntityDto | null> {
    const entity = await this.entityRepository.findById(id)
    return entity ? this.toDto(entity) : null
  }

  public async findByIdsInter(ids: string[]): Promise<Entity[]> {
    return this.entityRepository.findByIds(ids)
  }

  public async updateById(
    id: string,
    data: EntityUpdate
  ): Promise<EntityDto | null> {
    const entity = await this.entityRepository.updateById(id, data)
    return entity ? this.toDto(entity) : null
  }

  public async deleteById(id: string): Promise<EntityDto | null> {
    await this.relationshipService.deleteByEntityInter(id)
    const entity = await this.entityRepository.deleteById(id)
    return entity ? this.toDto(entity) : null
  }

  private toDto(domainObj: Entity): EntityDto {
    return {
      id: domainObj.id,
      type: domainObj.type,
      name: domainObj.name,
      description: domainObj.description,
      properties: domainObj.properties,
      aliases: domainObj.aliases,
      createdAt: domainObj.createdAt.toISOString(),
      updatedAt: domainObj.updatedAt.toISOString()
    }
  }
}
