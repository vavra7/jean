import type { NodeService } from "../node/index.js"
import type { RelationshipRepository } from "./relationship.repository.js"
import type {
  Relationship,
  RelationshipCreateDto,
  RelationshipDto,
  RelationshipUpdateDto
} from "./relationship.types.js"

export class RelationshipService {
  private readonly nodeService: NodeService
  private readonly relationshipRepository: RelationshipRepository

  constructor({
    nodeService,
    relationshipRepository
  }: {
    nodeService: NodeService
    relationshipRepository: RelationshipRepository
  }) {
    this.nodeService = nodeService
    this.relationshipRepository = relationshipRepository
  }

  public async create(data: RelationshipCreateDto): Promise<RelationshipDto> {
    if (data.fromNodeId === data.toNodeId) {
      throw new Error("fromNodeId and toNodeId must differ")
    }
    const ids = [data.fromNodeId, data.toNodeId]
    const nodes = await this.nodeService.findByIds(ids)
    const existingIds = nodes.map(node => node.id)
    const missingIds = ids.filter(id => !existingIds.includes(id))
    if (missingIds.length > 0) {
      throw new Error(`Nodes not found: ${missingIds.join(", ")}`)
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
    data: RelationshipUpdateDto
  ): Promise<RelationshipDto | null> {
    if (data.fromNodeId === data.toNodeId) {
      throw new Error("fromNodeId and toNodeId must differ")
    }
    const ids = [data.fromNodeId, data.toNodeId]
    const nodes = await this.nodeService.findByIds(ids)
    const existingIds = nodes.map(node => node.id)
    const missingIds = ids.filter(id => !existingIds.includes(id))
    if (missingIds.length > 0) {
      throw new Error(`Nodes not found: ${missingIds.join(", ")}`)
    }
    const relationship = await this.relationshipRepository.updateById(id, data)
    return relationship ? this.toDto(relationship) : null
  }

  public async deleteById(id: string): Promise<RelationshipDto | null> {
    const relationship = await this.relationshipRepository.deleteById(id)
    return relationship ? this.toDto(relationship) : null
  }

  /** @internal */
  public async deleteByNode(nodeId: string): Promise<void> {
    await this.relationshipRepository.deleteByNode(nodeId)
  }

  private toDto(domainObj: Relationship): RelationshipDto {
    return {
      id: domainObj.id,
      fromNodeId: domainObj.fromNodeId,
      relation: domainObj.relation,
      toNodeId: domainObj.toNodeId,
      properties: domainObj.properties,
      createdAt: domainObj.createdAt.toISOString(),
      updatedAt: domainObj.updatedAt.toISOString()
    }
  }
}
