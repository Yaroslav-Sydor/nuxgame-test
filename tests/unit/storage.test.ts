import { afterEach, describe, expect, it } from 'vitest'
import { readJson, removeItem, writeJson } from '~/shared/lib'

describe('storage helpers', () => {
  afterEach(() => localStorage.clear())

  it('writes and reads JSON round-trip', () => {
    writeJson('key', [1, 2, 3])
    expect(readJson<number[]>('key', [])).toEqual([1, 2, 3])
  })

  it('returns the fallback for a missing key', () => {
    expect(readJson('missing', 'fallback')).toBe('fallback')
  })

  it('returns the fallback for malformed JSON', () => {
    localStorage.setItem('broken', '{not json')
    expect(readJson('broken', null)).toBeNull()
  })

  it('removes an item', () => {
    writeJson('temp', 1)
    removeItem('temp')
    expect(readJson('temp', 'gone')).toBe('gone')
  })
})
