import type { RelationshipService } from "../relationship/index.js"
import type { NodeRepository } from "./node.repository.js"
import type {
  Node,
  NodeCreateDto,
  NodeDto,
  NodeUpdateDto
} from "./node.types.js"

export class NodeService {
  private readonly nodeRepository: NodeRepository
  private readonly relationshipService: RelationshipService

  constructor({
    nodeRepository,
    relationshipService
  }: {
    nodeRepository: NodeRepository
    relationshipService: RelationshipService
  }) {
    this.nodeRepository = nodeRepository
    this.relationshipService = relationshipService
  }

  public async create(data: NodeCreateDto): Promise<NodeDto> {
    const node = await this.nodeRepository.create(data)
    return this.toDto(node)
  }

  public async findAll(): Promise<NodeDto[]> {
    const nodes = await this.nodeRepository.findAll()
    return nodes.map(node => this.toDto(node))
  }

  public async findById(id: string): Promise<NodeDto | null> {
    const node = await this.nodeRepository.findById(id)
    return node ? this.toDto(node) : null
  }

  public async updateById(
    id: string,
    data: NodeUpdateDto
  ): Promise<NodeDto | null> {
    const node = await this.nodeRepository.updateById(id, data)
    return node ? this.toDto(node) : null
  }

  public async deleteById(id: string): Promise<NodeDto | null> {
    await this.relationshipService.deleteByNode(id)
    const node = await this.nodeRepository.deleteById(id)
    return node ? this.toDto(node) : null
  }

  /** @internal */
  public async findByIds(ids: string[]): Promise<Node[]> {
    return this.nodeRepository.findByIds(ids)
  }

  private toDto(domainObj: Node): NodeDto {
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
