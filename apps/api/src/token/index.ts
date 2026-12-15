import { asClass, type AwilixContainer } from "awilix"
import { TokenController } from "./token.controller.js"
import { TokenRepository } from "./token.repository.js"
import { TokenService } from "./token.service.js"

export { TokenController, TokenRepository, TokenService }
export { tokenRoutes } from "./token.routes.js"

export function registerToken(container: AwilixContainer): void {
  container.register({
    tokenRepository: asClass(TokenRepository).scoped(),
    tokenService: asClass(TokenService).scoped(),
    tokenController: asClass(TokenController).scoped()
  })
}
