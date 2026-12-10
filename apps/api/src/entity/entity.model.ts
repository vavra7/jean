import { model, Schema } from "mongoose"
import { EntityType } from "./entity.enums.js"
import type { Entity } from "./entity.types.js"

const entitySchema = new Schema<Entity>(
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
  } satisfies Record<
    Exclude<keyof Entity, "id" | "createdAt" | "updatedAt">,
    unknown
  >,
  { timestamps: true, collection: "entities" }
)

export const EntityModel = model("Entity", entitySchema)
