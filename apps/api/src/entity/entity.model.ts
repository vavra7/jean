import {
  type HydratedDocument,
  type InferSchemaType,
  model,
  Schema,
} from "mongoose";

const entitySchema = new Schema(
  {
    type: {
      type: String,
      required: true,
      enum: [
        "Person",
        "Organization",
        "Vehicle",
        "Property",
        "Contract",
        "InsurancePolicy",
        "PowerOfAttorney",
        "LegalMatter",
        "Document",
        "Project",
        "Other",
      ],
    },
    name: { type: String, required: true, trim: true },
    description: { type: String, default: null },
    properties: { type: Schema.Types.Mixed, default: {} },
    aliases: [{ type: String, trim: true }],
  },
  { timestamps: true, collection: "entities" },
);

export type EntityDocument = HydratedDocument<
  InferSchemaType<typeof entitySchema>
>;

export const EntityModel = model("Entity", entitySchema);
