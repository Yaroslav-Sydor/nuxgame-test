import { describe, expect, it } from 'vitest'
import { sortTodos } from '~/entities/todo'
import type { Todo } from '~/entities/todo'

const todos: Todo[] = [
  { id: 3, userId: 1, title: 'Alpha', completed: false, isFavorite: false },
  { id: 1, userId: 1, title: 'Zeta', completed: true, isFavorite: false },
  { id: 2, userId: 1, title: 'Mango', completed: false, isFavorite: true },
]

describe('sortTodos', () => {
  it('sorts by id ascending (default)', () => {
    const result = sortTodos(todos, { field: 'id', direction: 'asc' })
    expect(result.map(t => t.id)).toEqual([1, 2, 3])
  })

  it('sorts by id descending', () => {
    const result = sortTodos(todos, { field: 'id', direction: 'desc' })
    expect(result.map(t => t.id)).toEqual([3, 2, 1])
  })

  it('sorts by title ascending (case-insensitive)', () => {
    const result = sortTodos(todos, { field: 'title', direction: 'asc' })
    expect(result.map(t => t.title)).toEqual(['Alpha', 'Mango', 'Zeta'])
  })

  it('sorts by title descending', () => {
    const result = sortTodos(todos, { field: 'title', direction: 'desc' })
    expect(result.map(t => t.title)).toEqual(['Zeta', 'Mango', 'Alpha'])
  })

  it('does not mutate the original array', () => {
    const original = [...todos]
    sortTodos(todos, { field: 'id', direction: 'desc' })
    expect(todos).toEqual(original)
  })
})
