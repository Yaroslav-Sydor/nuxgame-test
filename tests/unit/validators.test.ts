import { describe, expect, it } from 'vitest'
import {
  isLettersOnly,
  isValidPhone,
  sanitizeDigits,
  sanitizeLetters,
  sanitizePhone,
} from '~/shared/lib'

describe('sanitizeLetters', () => {
  it('removes everything that is not a letter', () => {
    expect(sanitizeLetters('John123 Doe!')).toBe('JohnDoe')
  })

  it('keeps an already-valid value', () => {
    expect(sanitizeLetters('Bret')).toBe('Bret')
  })
})

describe('isLettersOnly', () => {
  it('is true for letters only', () => {
    expect(isLettersOnly('Antonette')).toBe(true)
  })

  it('is false for empty or mixed values', () => {
    expect(isLettersOnly('')).toBe(false)
    expect(isLettersOnly('Bret1')).toBe(false)
    expect(isLettersOnly('Leopoldo_Corkery')).toBe(false)
  })

  it('does not leak regex lastIndex state across calls', () => {
    expect(isLettersOnly('abc')).toBe(true)
    expect(isLettersOnly('abc')).toBe(true)
  })
})

describe('sanitizePhone', () => {
  it('keeps digits and symbols but removes letters', () => {
    expect(sanitizePhone('1-770 x56')).toBe('1-770 56')
  })
})

describe('sanitizeDigits', () => {
  it('keeps digits only', () => {
    expect(sanitizeDigits('id 12a3')).toBe('123')
  })
})

describe('isValidPhone', () => {
  it('requires at least one digit', () => {
    expect(isValidPhone('+1 (770)')).toBe(true)
    expect(isValidPhone('---')).toBe(false)
  })
})
