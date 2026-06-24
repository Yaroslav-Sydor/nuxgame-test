import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { debounce } from '~/shared/lib'

describe('debounce', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('invokes the function only once after the delay', () => {
    const spy = vi.fn()
    const debounced = debounce(spy, 200)

    debounced('a')
    debounced('b')
    debounced('c')
    expect(spy).not.toHaveBeenCalled()

    vi.advanceTimersByTime(200)
    expect(spy).toHaveBeenCalledTimes(1)
    expect(spy).toHaveBeenCalledWith('c')
  })

  it('cancel prevents a pending invocation', () => {
    const spy = vi.fn()
    const debounced = debounce(spy, 200)

    debounced('x')
    debounced.cancel()
    vi.advanceTimersByTime(500)

    expect(spy).not.toHaveBeenCalled()
  })
})
