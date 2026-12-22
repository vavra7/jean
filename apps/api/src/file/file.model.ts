import { model, Schema } from "mongoose"

export const fileSchema = new Schema(
  {
    name: { type: String, required: true },
    mimeType: { type: String, required: true },
    size: { type: Number, required: true },
    googleDriveFileId: { type: String, required: true }
  },
  { timestamps: true, collection: "files" }
)

export const FileModel = model("File", fileSchema)
