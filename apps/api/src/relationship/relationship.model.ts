import { model, Schema, Types } from "mongoose"
import { RelationEnum } from "./relationship.enums.js"

interface RelationshipDoc {
  from: Types.ObjectId
  relation: RelationEnum
  to: Types.ObjectId
  properties: Record<string, unknown>
  createdAt: Date
  updatedAt: Date
}

const relationshipSchema = new Schema<RelationshipDoc>(
  {
    from: { type: Schema.Types.ObjectId, required: true, ref: "Entity" },
    relation: {
      type: String,
      required: true,
      enum: Object.values(RelationEnum)
    },
    to: { type: Schema.Types.ObjectId, required: true, ref: "Entity" },
    properties: { type: Schema.Types.Mixed, default: {} }
  } satisfies Record<
    Exclude<keyof RelationshipDoc, "createdAt" | "updatedAt">,
    unknown
  >,
  { timestamps: true, collection: "relationships" }
)

export const RelationshipModel = model("Relationship", relationshipSchema)
