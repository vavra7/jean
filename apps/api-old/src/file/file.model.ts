import { model, Schema } from "mongoose"

export const fileSchema = new Schema(
  {
    name: { type: String, required: true },
    mimeType: { type: String, required: true },
    size: { type: Number, required: true },
    googleDriveFileId: { type: String, required: true },
    analysis: {
      type: new Schema(
        {
          kind: { type: String, required: true },
          indexable: { type: Boolean, required: true },
          text: { type: String, default: null }
        },
        { _id: false }
      ),
      default: null
    }
  },
  { timestamps: true, collection: "files" }
)

export const FileModel = model("File", fileSchema)
