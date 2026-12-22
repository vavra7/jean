import { model, Schema } from "mongoose"
import { RelationEnum } from "./relationship.enums.js"

export const relationshipSchema = new Schema(
  {
    fromNodeId: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: "Node"
    },
    relation: {
      type: String,
      required: true,
      enum: Object.values(RelationEnum)
    },
    toNodeId: { type: Schema.Types.ObjectId, required: true, ref: "Node" },
    properties: { type: Schema.Types.Mixed, default: {} }
  },
  { timestamps: true, collection: "relationships" }
)

export const RelationshipModel = model("Relationship", relationshipSchema)
