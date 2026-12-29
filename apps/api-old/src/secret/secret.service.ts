import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes
} from "node:crypto"
import { config } from "../config/index.js"
import type { SecretRepository } from "./secret.repository.js"
import type {
  Secret,
  SecretCreateDto,
  SecretDto,
  SecretUpdate,
  SecretUpdateDto
} from "./secret.types.js"

export class SecretService {
  private readonly secretRepository: SecretRepository
  private readonly encryptionKey = createHash("sha256")
    .update(config.SECRET_ENCRYPTION_KEY)
    .digest()

  constructor({ secretRepository }: { secretRepository: SecretRepository }) {
    this.secretRepository = secretRepository
  }

  public async create(data: SecretCreateDto): Promise<SecretDto> {
    const secret = await this.secretRepository.create({
      ...data,
      value: this.encrypt(data.value)
    })
    return this.toDto(secret)
  }

  public async findAll(): Promise<SecretDto[]> {
    const secrets = await this.secretRepository.findAll()
    return secrets.map(secret => this.toDto(secret))
  }

  public async findById(id: string): Promise<SecretDto | null> {
    const secret = await this.secretRepository.findById(id)
    return secret ? this.toDto(secret) : null
  }

  public async updateById(
    id: string,
    data: SecretUpdateDto
  ): Promise<SecretDto | null> {
    const secret = await this.secretRepository.updateById(id, {
      ...data,
      value: this.encrypt(data.value)
    })
    return secret ? this.toDto(secret) : null
  }

  public async deleteById(id: string): Promise<SecretDto | null> {
    const secret = await this.secretRepository.deleteById(id)
    return secret ? this.toDto(secret) : null
  }

  /** @internal */
  public async getByName(name: string): Promise<string | null> {
    const secret = await this.secretRepository.findByName(name)
    return secret ? this.decrypt(secret.value) : null
  }

  /** @internal */
  public async upsert(data: SecretUpdate): Promise<Secret> {
    const secret = await this.secretRepository.upsert({
      ...data,
      value: this.encrypt(data.value)
    })
    return secret
  }

  private toDto(domainObj: Secret): SecretDto {
    const value = this.decrypt(domainObj.value)
    const mask =
      value.length > 4 ? "*".repeat(value.length - 4) + value.slice(-4) : "*"
    return {
      id: domainObj.id,
      name: domainObj.name,
      value: mask,
      createdAt: domainObj.createdAt.toISOString(),
      updatedAt: domainObj.updatedAt.toISOString()
    }
  }

  private encrypt(plaintext: string): string {
    const iv = randomBytes(12)
    const cipher = createCipheriv("aes-256-gcm", this.encryptionKey, iv)
    const cipherText = Buffer.concat([
      cipher.update(plaintext, "utf8"),
      cipher.final()
    ])
    return Buffer.concat([iv, cipher.getAuthTag(), cipherText]).toString(
      "base64"
    )
  }

  private decrypt(payload: string): string {
    const data = Buffer.from(payload, "base64")
    const iv = data.subarray(0, 12)
    const tag = data.subarray(12, 28)
    const cipherText = data.subarray(28)
    const decipher = createDecipheriv("aes-256-gcm", this.encryptionKey, iv)
    decipher.setAuthTag(tag)
    const plaintext = Buffer.concat([
      decipher.update(cipherText),
      decipher.final()
    ])
    return plaintext.toString("utf8")
  }
}
