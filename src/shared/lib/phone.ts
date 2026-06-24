export function normalizePhone(value: string): string {
  const [main = ''] = value.split(/x/i)
  return main.replace(/\D/g, '')
}

export function isSamePhone(a: string, b: string): boolean {
  const normalizedA = normalizePhone(a)
  return normalizedA.length > 0 && normalizedA === normalizePhone(b)
}
