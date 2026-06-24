import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useToasts } from '~/shared/lib'

describe('useToasts', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    const { toasts, remove } = useToasts()
    toasts.value.forEach(toast => remove(toast.id))
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('adds success and error toasts', () => {
    const { toasts, success, error } = useToasts()

    success('Saved')
    error('Failed')

    expect(toasts.value).toHaveLength(2)
    expect(toasts.value[0]?.type).toBe('success')
    expect(toasts.value[1]?.type).toBe('error')
  })

  it('removes a toast manually', () => {
    const { toasts, success, remove } = useToasts()

    const id = success('Saved')
    remove(id)

    expect(toasts.value).toHaveLength(0)
  })

  it('auto-dismisses a toast after the timeout', () => {
    const { toasts, success } = useToasts()

    success('Saved', 1000)
    expect(toasts.value).toHaveLength(1)

    vi.advanceTimersByTime(1000)
    expect(toasts.value).toHaveLength(0)
  })
})
