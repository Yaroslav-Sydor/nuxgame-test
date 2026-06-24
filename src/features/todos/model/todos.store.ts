import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import {
  createTodo,
  deleteTodo,
  filterTodos,
  getTodos,
  getUniqueUserIds,
  patchTodo,
  sortTodos,
  type CreateTodoDto,
  type SortDirection,
  type Todo,
  type TodoDto,
  type TodoFilters,
  type TodoSort,
  type TodoSortField,
  type TodoStatusFilter,
  type UserIdFilter,
} from '~/entities/todo'
import { readJson, useToasts, writeJson } from '~/shared/lib'

const FAVORITES_KEY = 'todos:favorites'

export const useTodosStore = defineStore('todos', () => {
  const toasts = useToasts()

  const rawItems = ref<TodoDto[]>([])
  const favorites = ref<Set<number>>(new Set(readJson<number[]>(FAVORITES_KEY, [])))
  const pendingIds = ref<Set<number>>(new Set())
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  function setPending(id: number, value: boolean): void {
    const next = new Set(pendingIds.value)
    if (value)
      next.add(id)
    else
      next.delete(id)
    pendingIds.value = next
  }

  const status = ref<TodoStatusFilter>('all')
  const userId = ref<UserIdFilter>('all')
  const search = ref('')
  const sortField = ref<TodoSortField>('id')
  const sortDirection = ref<SortDirection>('asc')

  const items = computed<Todo[]>(() =>
    rawItems.value.map(todo => ({
      ...todo,
      isFavorite: favorites.value.has(todo.id),
    })),
  )

  const filters = computed<TodoFilters>(() => ({
    status: status.value,
    userId: userId.value,
    search: search.value,
  }))

  const sort = computed<TodoSort>(() => ({
    field: sortField.value,
    direction: sortDirection.value,
  }))

  const visibleTodos = computed(() =>
    sortTodos(filterTodos(items.value, filters.value), sort.value),
  )
  const favoriteTodos = computed(() => items.value.filter(todo => todo.isFavorite))
  const userIdOptions = computed(() => getUniqueUserIds(items.value))

  async function fetchTodos(): Promise<void> {
    if (rawItems.value.length > 0)
      return

    isLoading.value = true
    error.value = null

    try {
      rawItems.value = await getTodos()
    }
    catch {
      error.value = 'Failed to load todos. Please try again.'
    }
    finally {
      isLoading.value = false
    }
  }

  async function addTodo(dto: CreateTodoDto): Promise<void> {
    const created = await createTodo(dto)

    const nextId = rawItems.value.reduce((max, todo) => Math.max(max, todo.id), 0) + 1
    rawItems.value.unshift({ ...created, id: nextId })
    toasts.success('Todo added')
  }

  async function toggleComplete(id: number): Promise<void> {
    const todo = rawItems.value.find(t => t.id === id)
    if (!todo)
      return

    const previous = todo.completed
    todo.completed = !previous
    setPending(id, true)

    try {
      const updated = await patchTodo(id, { completed: todo.completed })
      todo.completed = updated.completed
      toasts.success(todo.completed ? 'Marked as completed' : 'Marked as uncompleted')
    }
    catch {
      todo.completed = previous
      toasts.error('Could not update status — change reverted')
    }
    finally {
      setPending(id, false)
    }
  }

  async function updateTitle(id: number, title: string): Promise<void> {
    const todo = rawItems.value.find(t => t.id === id)
    if (!todo)
      return

    const previous = todo.title
    todo.title = title
    setPending(id, true)

    try {
      const updated = await patchTodo(id, { title })
      todo.title = updated.title
      toasts.success('Todo updated')
    }
    catch {
      todo.title = previous
      toasts.error('Could not update todo — change reverted')
    }
    finally {
      setPending(id, false)
    }
  }

  async function removeTodo(id: number): Promise<void> {
    setPending(id, true)

    try {
      await deleteTodo(id)
      const index = rawItems.value.findIndex(t => t.id === id)
      if (index !== -1)
        rawItems.value.splice(index, 1)

      if (favorites.value.has(id)) {
        const next = new Set(favorites.value)
        next.delete(id)
        favorites.value = next
        writeJson(FAVORITES_KEY, [...next])
      }

      toasts.success('Todo deleted')
    }
    catch {
      toasts.error('Could not delete todo')
    }
    finally {
      setPending(id, false)
    }
  }

  function toggleFavorite(id: number): void {
    const next = new Set(favorites.value)

    if (next.has(id))
      next.delete(id)
    else
      next.add(id)

    favorites.value = next
    writeJson(FAVORITES_KEY, [...next])
  }

  return {
    items,
    visibleTodos,
    favoriteTodos,
    userIdOptions,
    pendingIds,
    isLoading,
    error,
    status,
    userId,
    search,
    sortField,
    sortDirection,
    fetchTodos,
    addTodo,
    toggleComplete,
    updateTitle,
    removeTodo,
    toggleFavorite,
  }
})
