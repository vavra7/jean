import mongoose from "mongoose";

const entitySchema = new mongoose.Schema(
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
    properties: { type: mongoose.Schema.Types.Mixed, default: {} },
    aliases: [{ type: String, trim: true }],
  },
  { timestamps: true, collection: "entities" },
);

export type EntityDocument = mongoose.HydratedDocument<
  mongoose.InferSchemaType<typeof entitySchema>
>;

export const Entity = mongoose.model("Entity", entitySchema);
