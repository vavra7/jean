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

export type EntityUpdateInput = EntityCreateInput;

export class EntityService {
  public async create(dto: EntityCreateInput): Promise<EntityDocument> {
    return Entity.create(dto);
  }

  public async findAll(): Promise<EntityDocument[]> {
    return Entity.find().sort({ createdAt: -1 }).exec();
  }

  public async findById(id: string): Promise<EntityDocument | null> {
    return Entity.findById(id).exec();
  }

  public async update(
    id: string,
    dto: EntityUpdateInput,
  ): Promise<EntityDocument | null> {
    return Entity.findByIdAndUpdate(id, dto, {
      new: true,
      runValidators: true,
    }).exec();
  }

  public async delete(id: string): Promise<EntityDocument | null> {
    return Entity.findByIdAndDelete(id).exec();
  }
}
