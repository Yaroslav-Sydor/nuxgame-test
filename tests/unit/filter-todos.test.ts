import { describe, expect, it } from 'vitest'
import { filterTodos, getUniqueUserIds } from '~/entities/todo'
import type { Todo, TodoFilters } from '~/entities/todo'

const todos: Todo[] = [
  { id: 1, userId: 1, title: 'Buy milk', completed: false, isFavorite: true },
  { id: 2, userId: 1, title: 'Walk the dog', completed: true, isFavorite: false },
  { id: 3, userId: 2, title: 'Write tests', completed: false, isFavorite: false },
  { id: 4, userId: 3, title: 'Read a book', completed: true, isFavorite: true },
]

const base: TodoFilters = { status: 'all', userId: 'all', search: '' }

describe('filterTodos', () => {
  it('returns everything with default filters', () => {
    expect(filterTodos(todos, base)).toHaveLength(4)
  })

  it('filters by completed / uncompleted status', () => {
    expect(filterTodos(todos, { ...base, status: 'completed' }).map(t => t.id)).toEqual([2, 4])
    expect(filterTodos(todos, { ...base, status: 'uncompleted' }).map(t => t.id)).toEqual([1, 3])
  })

  it('filters by favorites', () => {
    expect(filterTodos(todos, { ...base, status: 'favorites' }).map(t => t.id)).toEqual([1, 4])
  })

  it('filters by userId', () => {
    expect(filterTodos(todos, { ...base, userId: 1 }).map(t => t.id)).toEqual([1, 2])
  })

  it('searches the title case-insensitively', () => {
    expect(filterTodos(todos, { ...base, search: 'WALK' }).map(t => t.id)).toEqual([2])
  })

  it('combines status, user and search', () => {
    const result = filterTodos(todos, { status: 'uncompleted', userId: 1, search: 'milk' })
    expect(result.map(t => t.id)).toEqual([1])
  })
})

describe('getUniqueUserIds', () => {
  it('returns sorted unique ids', () => {
    expect(getUniqueUserIds(todos)).toEqual([1, 2, 3])
  })
})
