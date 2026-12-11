import type { RelationshipRepository } from "./relationship.repository.js"
import type {
  Relationship,
  RelationshipCreate,
  RelationshipDto,
  RelationshipUpdate
} from "./relationship.types.js"

export class RelationshipService {
  private readonly relationshipRepository: RelationshipRepository

  constructor({
    relationshipRepository
  }: {
    relationshipRepository: RelationshipRepository
  }) {
    this.relationshipRepository = relationshipRepository
  }

  public async create(data: RelationshipCreate): Promise<RelationshipDto> {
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
    const relationship = await this.relationshipRepository.updateById(id, data)
    return relationship ? this.toDto(relationship) : null
  }

  public async deleteById(id: string): Promise<RelationshipDto | null> {
    const relationship = await this.relationshipRepository.deleteById(id)
    return relationship ? this.toDto(relationship) : null
  }

  private toDto(relationship: Relationship): RelationshipDto {
    return {
      id: relationship.id,
      from: relationship.from,
      relation: relationship.relation,
      to: relationship.to,
      properties: relationship.properties,
      createdAt: relationship.createdAt.toISOString(),
      updatedAt: relationship.updatedAt.toISOString()
    }
  }
}
