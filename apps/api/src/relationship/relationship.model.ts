import { model, Schema } from "mongoose"
import { RelationEnum } from "./relationship.enums.js"

export const relationshipSchema = new Schema(
  {
    fromEntityId: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "Entity"
    },
    relation: {
      type: String,
      required: true,
      enum: Object.values(RelationEnum)
    },
    toEntityId: { type: Schema.Types.ObjectId, required: true, ref: "Entity" },
    properties: { type: Schema.Types.Mixed, default: {} }
  },
  { timestamps: true, collection: "relationships" }
)

export const RelationshipModel = model("Relationship", relationshipSchema)
