import { describe, expect, it } from 'vitest'
import { isSamePhone, normalizePhone } from '~/shared/lib'

describe('normalizePhone', () => {
  it('strips formatting and drops the extension', () => {
    expect(normalizePhone('1-770-736-8031 x56442')).toBe('17707368031')
    expect(normalizePhone('010-692-6593 x09125')).toBe('0106926593')
  })

  it('handles already-normalized input', () => {
    expect(normalizePhone('17707368031')).toBe('17707368031')
  })
})

describe('isSamePhone', () => {
  it('matches numbers that differ only by formatting/extension', () => {
    expect(isSamePhone('1-770-736-8031 x56442', '17707368031')).toBe(true)
    expect(isSamePhone('(770) 736 8031', '1-770-736-8031 x1')).toBe(false)
  })

  it('is false when there are no significant digits', () => {
    expect(isSamePhone('xx', '17707368031')).toBe(false)
  })
})
