import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { createTodo, deleteTodo, getTodos, patchTodo } from '~/entities/todo'
import { useTodosStore } from '~/features/todos'

vi.mock('~/entities/todo', async (importOriginal) => {
  const actual = await importOriginal<typeof import('~/entities/todo')>()
  return {
    ...actual,
    getTodos: vi.fn(),
    createTodo: vi.fn(),
    patchTodo: vi.fn(),
    deleteTodo: vi.fn(),
  }
})

const mockGetTodos = vi.mocked(getTodos)
const mockCreateTodo = vi.mocked(createTodo)
const mockPatchTodo = vi.mocked(patchTodo)
const mockDeleteTodo = vi.mocked(deleteTodo)

describe('todos store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
    vi.clearAllMocks()
  })

  it('fetches todos and exposes unique user ids', async () => {
    mockGetTodos.mockResolvedValue([
      { userId: 1, id: 1, title: 'a', completed: false },
      { userId: 2, id: 2, title: 'b', completed: true },
    ])

    const store = useTodosStore()
    await store.fetchTodos()

    expect(store.items).toHaveLength(2)
    expect(store.userIdOptions).toEqual([1, 2])
  })

  it('does not refetch when data is already loaded', async () => {
    mockGetTodos.mockResolvedValue([{ userId: 1, id: 1, title: 'a', completed: false }])

    const store = useTodosStore()
    await store.fetchTodos()
    await store.fetchTodos()

    expect(mockGetTodos).toHaveBeenCalledTimes(1)
  })

  it('toggles favorite and persists ids to localStorage', async () => {
    mockGetTodos.mockResolvedValue([{ userId: 1, id: 1, title: 'a', completed: false }])

    const store = useTodosStore()
    await store.fetchTodos()

    store.toggleFavorite(1)
    expect(store.items[0]?.isFavorite).toBe(true)
    expect(JSON.parse(localStorage.getItem('todos:favorites') ?? '[]')).toEqual([1])

    store.toggleFavorite(1)
    expect(store.items[0]?.isFavorite).toBe(false)
  })

  it('adds a todo optimistically with a locally-unique id', async () => {
    mockGetTodos.mockResolvedValue([{ userId: 1, id: 5, title: 'a', completed: false }])
    mockCreateTodo.mockResolvedValue({ userId: 2, id: 201, title: 'new', completed: false })

    const store = useTodosStore()
    await store.fetchTodos()
    await store.addTodo({ userId: 2, title: 'new' })

    expect(store.items).toHaveLength(2)
    expect(store.items[0]?.id).toBe(6)
    expect(store.items[0]?.title).toBe('new')
  })

  it('records an error message when the fetch fails', async () => {
    mockGetTodos.mockRejectedValue(new Error('network'))

    const store = useTodosStore()
    await store.fetchTodos()

    expect(store.error).toBeTruthy()
  })

  it('toggleComplete flips completed optimistically then syncs from server', async () => {
    mockGetTodos.mockResolvedValue([{ userId: 1, id: 1, title: 'a', completed: false }])
    mockPatchTodo.mockResolvedValue({ userId: 1, id: 1, title: 'a', completed: true })

    const store = useTodosStore()
    await store.fetchTodos()
    await store.toggleComplete(1)

    expect(store.items[0]?.completed).toBe(true)
    expect(mockPatchTodo).toHaveBeenCalledWith(1, { completed: true })
  })

  it('toggleComplete reverts on API error', async () => {
    mockGetTodos.mockResolvedValue([{ userId: 1, id: 1, title: 'a', completed: false }])
    mockPatchTodo.mockRejectedValue(new Error('network'))

    const store = useTodosStore()
    await store.fetchTodos()
    await store.toggleComplete(1)

    expect(store.items[0]?.completed).toBe(false)
  })

  it('updateTitle applies optimistically then syncs from server', async () => {
    mockGetTodos.mockResolvedValue([{ userId: 1, id: 1, title: 'old', completed: false }])
    mockPatchTodo.mockResolvedValue({ userId: 1, id: 1, title: 'new', completed: false })

    const store = useTodosStore()
    await store.fetchTodos()
    await store.updateTitle(1, 'new')

    expect(store.items[0]?.title).toBe('new')
    expect(mockPatchTodo).toHaveBeenCalledWith(1, { title: 'new' })
  })

  it('updateTitle reverts the title on API error', async () => {
    mockGetTodos.mockResolvedValue([{ userId: 1, id: 1, title: 'old', completed: false }])
    mockPatchTodo.mockRejectedValue(new Error('network'))

    const store = useTodosStore()
    await store.fetchTodos()
    await store.updateTitle(1, 'new')

    expect(store.items[0]?.title).toBe('old')
  })

  it('removeTodo removes the item and cleans up favorites', async () => {
    mockGetTodos.mockResolvedValue([{ userId: 1, id: 1, title: 'a', completed: false }])
    mockDeleteTodo.mockResolvedValue(undefined)

    const store = useTodosStore()
    await store.fetchTodos()
    store.toggleFavorite(1)
    expect(store.items[0]?.isFavorite).toBe(true)

    await store.removeTodo(1)

    expect(store.items).toHaveLength(0)
    expect(JSON.parse(localStorage.getItem('todos:favorites') ?? '[]')).toEqual([])
  })

  it('visibleTodos respects the active sort', async () => {
    mockGetTodos.mockResolvedValue([
      { userId: 1, id: 1, title: 'Zeta', completed: false },
      { userId: 1, id: 2, title: 'Alpha', completed: false },
    ])

    const store = useTodosStore()
    await store.fetchTodos()

    store.sortField = 'title'
    store.sortDirection = 'asc'

    expect(store.visibleTodos.map(t => t.title)).toEqual(['Alpha', 'Zeta'])
  })
})
