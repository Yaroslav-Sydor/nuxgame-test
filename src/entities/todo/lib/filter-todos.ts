import type { Todo, TodoFilters } from '../model/types'

function matchesStatus(todo: Todo, status: TodoFilters['status']): boolean {
  switch (status) {
    case 'completed':
      return todo.completed
    case 'uncompleted':
      return !todo.completed
    case 'favorites':
      return todo.isFavorite
    case 'all':
    default:
      return true
  }
}

function matchesUser(todo: Todo, userId: TodoFilters['userId']): boolean {
  return userId === 'all' || todo.userId === userId
}

function matchesSearch(todo: Todo, search: string): boolean {
  const query = search.trim().toLowerCase()
  return query.length === 0 || todo.title.toLowerCase().includes(query)
}

export function filterTodos(todos: Todo[], filters: TodoFilters): Todo[] {
  return todos.filter(todo =>
    matchesStatus(todo, filters.status)
    && matchesUser(todo, filters.userId)
    && matchesSearch(todo, filters.search),
  )
}

export function getUniqueUserIds(todos: Todo[]): number[] {
  return [...new Set(todos.map(todo => todo.userId))].sort((a, b) => a - b)
}
