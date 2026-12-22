import { model, Schema } from "mongoose"
import { NodeType } from "./node.enums.js"

export const nodeSchema = new Schema(
  {
    type: {
      type: String,
      required: true,
      enum: Object.values(NodeType)
    },
    name: { type: String, required: true, trim: true },
    description: { type: String, default: null },
    properties: { type: Schema.Types.Mixed, default: {} },
    aliases: [{ type: String, trim: true }]
  },
  { timestamps: true, collection: "nodes" }
)

export const NodeModel = model("Node", nodeSchema)
