import { asClass, type AwilixContainer } from "awilix"
import { NodeController } from "./node.controller.js"
import { NodeRepository } from "./node.repository.js"
import { NodeService } from "./node.service.js"

export { NodeController, NodeRepository, NodeService }
export { nodeRoutes } from "./node.routes.js"

export function registerNode(container: AwilixContainer): void {
  container.register({
    nodeRepository: asClass(NodeRepository).scoped(),
    nodeService: asClass(NodeService).scoped(),
    nodeController: asClass(NodeController).scoped()
  })
}
