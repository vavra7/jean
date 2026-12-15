import { asClass, type AwilixContainer } from "awilix"
import { GoogleDriveClient } from "./google-drive.client.js"
import { GoogleDriveController } from "./google-drive.controller.js"
import { GoogleDriveService } from "./google-drive.service.js"

export { GoogleDriveClient, GoogleDriveController, GoogleDriveService }
export { googleDriveRoutes } from "./google-drive.routes.js"

export function registerGoogleDrive(container: AwilixContainer): void {
  container.register({
    googleDriveClient: asClass(GoogleDriveClient).scoped(),
    googleDriveService: asClass(GoogleDriveService).scoped(),
    googleDriveController: asClass(GoogleDriveController).scoped()
  })
}
