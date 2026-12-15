import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes
} from "node:crypto"
import { config } from "../config/index.js"
import type { TokenRepository } from "./token.repository.js"
import type {
  Token,
  TokenCreate,
  TokenDto,
  TokenUpdate
} from "./token.types.js"

export class TokenService {
  private readonly tokenRepository: TokenRepository
  private readonly encryptionKey = createHash("sha256")
    .update(config.TOKEN_ENCRYPTION_KEY)
    .digest()

  constructor({ tokenRepository }: { tokenRepository: TokenRepository }) {
    this.tokenRepository = tokenRepository
  }

  public async create(data: TokenCreate): Promise<TokenDto> {
    const token = await this.tokenRepository.create({
      ...data,
      value: this.encrypt(data.value)
    })
    return this.toDto(token)
  }

  public async findAll(): Promise<TokenDto[]> {
    const tokens = await this.tokenRepository.findAll()
    return tokens.map(token => this.toDto(token))
  }

  public async findById(id: string): Promise<TokenDto | null> {
    const token = await this.tokenRepository.findById(id)
    return token ? this.toDto(token) : null
  }

  public async updateById(
    id: string,
    data: TokenUpdate
  ): Promise<TokenDto | null> {
    const token = await this.tokenRepository.updateById(id, {
      ...data,
      value: this.encrypt(data.value)
    })
    return token ? this.toDto(token) : null
  }

  public async deleteById(id: string): Promise<TokenDto | null> {
    const token = await this.tokenRepository.deleteById(id)
    return token ? this.toDto(token) : null
  }

  /** @internal */
  public async getSecretByName(name: string): Promise<string | null> {
    const token = await this.tokenRepository.findByName(name)
    return token ? this.decrypt(token.value) : null
  }

  /** @internal */
  public async upsert(data: TokenUpdate): Promise<Token> {
    const token = await this.tokenRepository.upsert({
      ...data,
      value: this.encrypt(data.value)
    })
    return token
  }

  private toDto(domainObj: Token): TokenDto {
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
