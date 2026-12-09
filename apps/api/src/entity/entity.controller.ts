import type { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import type { EntityService } from "./entity.service.js";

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

export class EntityController {
  private readonly entityService: EntityService;

  constructor({ entityService }: { entityService: EntityService }) {
    this.entityService = entityService;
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
    return reply.code(201).send(entity);
  }
}
