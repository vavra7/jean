import { Entity, type EntityDocument } from "./entity.schema.js";

export type EntityCreateInput = {
  type:
    | "Person"
    | "Organization"
    | "Vehicle"
    | "Property"
    | "Contract"
    | "InsurancePolicy"
    | "PowerOfAttorney"
    | "LegalMatter"
    | "Document"
    | "Project"
    | "Other";
  name: string;
  description?: string | null;
  properties?: Record<string, unknown>;
  aliases?: string[];
};

export class EntityService {
  public async create(dto: EntityCreateInput): Promise<EntityDocument> {
    return Entity.create(dto);
  }
}
