import type { FastifyReply, FastifyRequest } from "fastify";
import mongoose from "mongoose";
import { z } from "zod";
import type { EntityService } from "./entity.service.js";
import type { Entity, EntityDto } from "./entity.types.js";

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

type EntityParams = { id: string };

export class EntityController {
  private readonly entityService: EntityService;

  constructor({ entityService }: { entityService: EntityService }) {
    this.entityService = entityService;
  }

  private toDto(entity: Entity): EntityDto {
    return {
      id: entity.id,
      type: entity.type,
      name: entity.name,
      description: entity.description,
      properties: entity.properties,
      aliases: entity.aliases,
      createdAt: entity.createdAt.toISOString(),
      updatedAt: entity.updatedAt.toISOString(),
    };
  }

  public async create(
    request: FastifyRequest,
    reply: FastifyReply,
  ): Promise<unknown> {
    const parsed = entityPayloadSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: "Invalid entity payload" });
    }
    const entity = await this.entityService.create(parsed.data);
    return reply.code(201).send(this.toDto(entity));
  }

  public async list(
    _request: FastifyRequest,
    reply: FastifyReply,
  ): Promise<unknown> {
    const entities = await this.entityService.findAll();
    return reply.code(200).send(entities.map((entity) => this.toDto(entity)));
  }

  public async getById(
    request: FastifyRequest,
    reply: FastifyReply,
  ): Promise<unknown> {
    const { id } = request.params as EntityParams;
    if (!mongoose.isValidObjectId(id)) {
      return reply.code(400).send({ error: "Invalid entity id" });
    }
    const entity = await this.entityService.findById(id);
    if (!entity) {
      return reply.code(404).send({ error: "Entity not found" });
    }
    return reply.code(200).send(this.toDto(entity));
  }

  public async update(
    request: FastifyRequest,
    reply: FastifyReply,
  ): Promise<unknown> {
    const { id } = request.params as EntityParams;
    if (!mongoose.isValidObjectId(id)) {
      return reply.code(400).send({ error: "Invalid entity id" });
    }
    const parsed = entityPayloadSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: "Invalid entity payload" });
    }
    const entity = await this.entityService.update(id, parsed.data);
    if (!entity) {
      return reply.code(404).send({ error: "Entity not found" });
    }
    return reply.code(200).send(this.toDto(entity));
  }

  public async delete(
    request: FastifyRequest,
    reply: FastifyReply,
  ): Promise<unknown> {
    const { id } = request.params as EntityParams;
    if (!mongoose.isValidObjectId(id)) {
      return reply.code(400).send({ error: "Invalid entity id" });
    }
    const entity = await this.entityService.delete(id);
    if (!entity) {
      return reply.code(404).send({ error: "Entity not found" });
    }
    return reply.code(204).send();
  }
}
