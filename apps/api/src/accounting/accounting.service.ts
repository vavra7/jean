import { createWriteStream, existsSync } from "node:fs";
import { mkdir, rename } from "node:fs/promises";
import { basename, dirname, extname, join, resolve } from "node:path";
import { pipeline } from "node:stream/promises";
import { fileURLToPath } from "node:url";
import type { MultipartFile } from "@fastify/multipart";
import type { ReceiptDateService } from "./receipt-date.js";

export class AccountingService {
  private readonly tempDir: string;
  private readonly receiptDateService: ReceiptDateService;

  constructor({
    receiptDateService,
  }: {
    receiptDateService: ReceiptDateService;
  }) {
    this.receiptDateService = receiptDateService;
    this.tempDir = resolve(
      dirname(fileURLToPath(import.meta.url)),
      "../../temp",
    );
  }

  private availableTempName(name: string, sourceName?: string): string {
    if (name === sourceName || !existsSync(join(this.tempDir, name)))
      return name;
    const ext = extname(name);
    const stem = basename(name, ext);
    let suffix = 2;
    let candidate = `${stem}_${suffix}${ext}`;
    while (
      candidate !== sourceName &&
      existsSync(join(this.tempDir, candidate))
    ) {
      suffix += 1;
      candidate = `${stem}_${suffix}${ext}`;
    }
    return candidate;
  }

  private async renameReceipt(name: string): Promise<string> {
    if (extname(name).toLowerCase() !== ".pdf") return name;
    const date = await this.receiptDateService.extract(
      join(this.tempDir, name),
    );
    if (!date) return name;
    const stamp = date.replace(/-/g, "");
    const nextName = this.availableTempName(`${stamp}_benzin.pdf`, name);
    await rename(join(this.tempDir, name), join(this.tempDir, nextName));
    return nextName;
  }

  public async uploadGasReceipts(
    files: AsyncIterable<MultipartFile>,
  ): Promise<string[]> {
    await mkdir(this.tempDir, { recursive: true });
    const saved: string[] = [];
    for await (const file of files) {
      if (!file.filename) continue;
      const name = this.availableTempName(basename(file.filename));
      await pipeline(file.file, createWriteStream(join(this.tempDir, name)));
      saved.push(await this.renameReceipt(name));
    }
    return saved;
  }
}
