import type { EntityService } from "../entity/entity.service.js"
import type { RelationshipRepository } from "./relationship.repository.js"
import type {
  Relationship,
  RelationshipCreate,
  RelationshipDto,
  RelationshipUpdate
} from "./relationship.types.js"

export class RelationshipService {
  private readonly entityService: EntityService
  private readonly relationshipRepository: RelationshipRepository

  constructor({
    entityService,
    relationshipRepository
  }: {
    entityService: EntityService
    relationshipRepository: RelationshipRepository
  }) {
    this.entityService = entityService
    this.relationshipRepository = relationshipRepository
  }

  public async create(data: RelationshipCreate): Promise<RelationshipDto> {
    if (data.fromEntityId === data.toEntityId) {
      throw new Error("fromEntityId and toEntityId must differ")
    }
    const ids = [data.fromEntityId, data.toEntityId]
    const entities = await this.entityService.findByIdsInter(ids)
    const existingIds = entities.map(entity => entity.id)
    const missingIds = ids.filter(id => !existingIds.includes(id))
    if (missingIds.length > 0) {
      throw new Error(`Entities not found: ${missingIds.join(", ")}`)
    }
    const relationship = await this.relationshipRepository.create(data)
    return this.toDto(relationship)
  }

  public async findAll(): Promise<RelationshipDto[]> {
    const relationships = await this.relationshipRepository.findAll()
    return relationships.map(relationship => this.toDto(relationship))
  }

  public async findById(id: string): Promise<RelationshipDto | null> {
    const relationship = await this.relationshipRepository.findById(id)
    return relationship ? this.toDto(relationship) : null
  }

  public async updateById(
    id: string,
    data: RelationshipUpdate
  ): Promise<RelationshipDto | null> {
    if (data.fromEntityId === data.toEntityId) {
      throw new Error("fromEntityId and toEntityId must differ")
    }
    const ids = [data.fromEntityId, data.toEntityId]
    const entities = await this.entityService.findByIdsInter(ids)
    const existingIds = entities.map(entity => entity.id)
    const missingIds = ids.filter(id => !existingIds.includes(id))
    if (missingIds.length > 0) {
      throw new Error(`Entities not found: ${missingIds.join(", ")}`)
    }
    const relationship = await this.relationshipRepository.updateById(id, data)
    return relationship ? this.toDto(relationship) : null
  }

  public async deleteById(id: string): Promise<RelationshipDto | null> {
    const relationship = await this.relationshipRepository.deleteById(id)
    return relationship ? this.toDto(relationship) : null
  }

  public async deleteByEntityInter(entityId: string): Promise<void> {
    await this.relationshipRepository.deleteByEntity(entityId)
  }

  private toDto(domainObj: Relationship): RelationshipDto {
    return {
      id: domainObj.id,
      fromEntityId: domainObj.fromEntityId,
      relation: domainObj.relation,
      toEntityId: domainObj.toEntityId,
      properties: domainObj.properties,
      createdAt: domainObj.createdAt.toISOString(),
      updatedAt: domainObj.updatedAt.toISOString()
    }
  }
}
