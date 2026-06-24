const NON_LETTERS_GLOBAL = /[^a-z]/gi
const LETTERS_GLOBAL = /[a-z]/gi
const LETTERS_ONLY = /^[a-z]+$/i
const HAS_DIGIT = /\d/

export function sanitizeLetters(value: string): string {
  return value.replace(NON_LETTERS_GLOBAL, '')
}

export function isLettersOnly(value: string): boolean {
  return LETTERS_ONLY.test(value)
}

export function sanitizePhone(value: string): string {
  return value.replace(LETTERS_GLOBAL, '')
}

export function sanitizeDigits(value: string): string {
  return value.replace(/\D/g, '')
}

export function isValidPhone(value: string): boolean {
  return HAS_DIGIT.test(value)
}
