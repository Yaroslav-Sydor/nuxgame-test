import { readonly, ref } from 'vue'

export type ToastType = 'success' | 'error'

export interface Toast {
  id: number
  type: ToastType
  message: string
}

const DEFAULT_TIMEOUT = 4000

const items = ref<Toast[]>([])
let counter = 0

function remove(id: number): void {
  items.value = items.value.filter(toast => toast.id !== id)
}

function push(type: ToastType, message: string, timeout = DEFAULT_TIMEOUT): number {
  const id = ++counter
  items.value = [...items.value, { id, type, message }]

  if (timeout > 0 && typeof window !== 'undefined')
    window.setTimeout(() => remove(id), timeout)

  return id
}

export function useToasts() {
  return {
    toasts: readonly(items),
    success: (message: string, timeout?: number) => push('success', message, timeout),
    error: (message: string, timeout?: number) => push('error', message, timeout),
    remove,
  }
}
