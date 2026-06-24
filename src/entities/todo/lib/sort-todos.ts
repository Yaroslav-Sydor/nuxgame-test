import type { Todo, TodoSort } from '../model/types'

export function sortTodos(todos: Todo[], sort: TodoSort): Todo[] {
  return [...todos].sort((a, b) => {
    let cmp: number

    if (sort.field === 'title') {
      cmp = a.title.localeCompare(b.title, undefined, { sensitivity: 'base' })
    }
    else {
      cmp = a.id - b.id
    }

    return sort.direction === 'desc' ? -cmp : cmp
  })
}
