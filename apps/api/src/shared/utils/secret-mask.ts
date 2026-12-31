export function maskSecret(value: string): string {
  return value.length > 4 ? "*".repeat(4) + value.slice(-4) : "*"
}
