import { onBeforeUnmount, watch, type Ref } from 'vue'

export interface UseInfiniteScrollOptions {
  rootMargin?: string
}

export function useInfiniteScroll(
  target: Ref<HTMLElement | null>,
  onLoadMore: () => void,
  options: UseInfiniteScrollOptions = {},
): void {
  const { rootMargin = '200px' } = options
  let observer: IntersectionObserver | null = null

  function cleanup(): void {
    observer?.disconnect()
    observer = null
  }

  watch(target, (el) => {
    cleanup()

    if (!el || typeof IntersectionObserver === 'undefined')
      return

    observer = new IntersectionObserver((entries) => {
      if (entries.some(entry => entry.isIntersecting))
        onLoadMore()
    }, { rootMargin })

    observer.observe(el)
  }, { immediate: true })

  onBeforeUnmount(cleanup)
}
