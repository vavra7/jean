import { z } from "zod";

const entityPayloadSchema = z.object({
  type: z.enum([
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
  ]),
  name: z.string().min(1).trim(),
  description: z.string().nullable().optional(),
  properties: z.record(z.string(), z.unknown()).optional(),
  aliases: z.array(z.string().trim()).optional(),
});

export const entitySchemas = { payload: entityPayloadSchema };
