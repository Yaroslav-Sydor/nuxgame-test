import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { getTodos } from '~/entities/todo'
import { useTodosStore } from '~/features/todos'
import { TodoBoard } from '~/widgets/todo-board'

vi.mock('~/entities/todo', async (importOriginal) => {
  const actual = await importOriginal<typeof import('~/entities/todo')>()
  return { ...actual, getTodos: vi.fn(), createTodo: vi.fn() }
})

vi.stubGlobal('useId', () => 'id')

let lastObserverCallback: IntersectionObserverCallback | null = null

class MockIntersectionObserver {
  callback: IntersectionObserverCallback
  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback
    lastObserverCallback = callback
  }

  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
  takeRecords(): IntersectionObserverEntry[] {
    return []
  }
}

vi.stubGlobal('IntersectionObserver', MockIntersectionObserver)

function triggerInfiniteScroll(): void {
  lastObserverCallback?.([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver)
}

const mockGetTodos = vi.mocked(getTodos)

let pinia: ReturnType<typeof createPinia>

function mountBoard() {
  return mount(TodoBoard, { global: { plugins: [pinia] } })
}

function buildTodos(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    userId: 1,
    id: i + 1,
    title: `Todo ${i + 1}`,
    completed: false,
  }))
}

describe('TodoBoard', () => {
  beforeEach(() => {
    pinia = createPinia()
    setActivePinia(pinia)
    localStorage.clear()
    vi.clearAllMocks()
    mockGetTodos.mockResolvedValue([
      { userId: 1, id: 1, title: 'Alpha', completed: false },
      { userId: 2, id: 2, title: 'Beta', completed: true },
    ])
  })

  it('fetches and renders the todo list on mount', async () => {
    const wrapper = mountBoard()
    await flushPromises()

    const items = wrapper.findAll('.todo-item')
    expect(items).toHaveLength(2)
    expect(wrapper.text()).toContain('Alpha')
    expect(wrapper.text()).toContain('Beta')
  })

  it('toggles a favorite from the list', async () => {
    const wrapper = mountBoard()
    await flushPromises()

    const store = useTodosStore()
    await wrapper.findAll('.todo-item__fav')[0]!.trigger('click')

    expect(store.items.find(todo => todo.id === 1)?.isFavorite).toBe(true)
  })

  it('renders only the first page and shows the sentinel when more exist', async () => {
    mockGetTodos.mockResolvedValue(buildTodos(50))

    const wrapper = mountBoard()
    await flushPromises()

    expect(wrapper.findAll('.todo-item')).toHaveLength(30)
    expect(wrapper.find('.todo-board__sentinel').exists()).toBe(true)
  })

  it('loads the next page when the sentinel intersects', async () => {
    mockGetTodos.mockResolvedValue(buildTodos(50))

    const wrapper = mountBoard()
    await flushPromises()

    triggerInfiniteScroll()
    await flushPromises()

    expect(wrapper.findAll('.todo-item')).toHaveLength(50)
    expect(wrapper.find('.todo-board__sentinel').exists()).toBe(false)
  })
})
