import { model, Schema } from "mongoose"
import { EntityType } from "./entity.enums.js"

export const entitySchema = new Schema(
  {
    type: {
      type: String,
      required: true,
      enum: Object.values(EntityType)
    },
    name: { type: String, required: true, trim: true },
    description: { type: String, default: null },
    properties: { type: Schema.Types.Mixed, default: {} },
    aliases: [{ type: String, trim: true }]
  },
  { timestamps: true, collection: "entities" }
)

export const EntityModel = model("Entity", entitySchema)
