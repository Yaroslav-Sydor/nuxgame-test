export interface TodoDto {
  userId: number
  id: number
  title: string
  completed: boolean
}

export interface Todo extends TodoDto {
  isFavorite: boolean
}

export type CreateTodoDto = Pick<TodoDto, 'userId' | 'title'>

export type TodoStatusFilter = 'all' | 'completed' | 'uncompleted' | 'favorites'

export type UserIdFilter = number | 'all'

export interface TodoFilters {
  status: TodoStatusFilter
  userId: UserIdFilter
  search: string
}

export type TodoSortField = 'id' | 'title'

export type SortDirection = 'asc' | 'desc'

export interface TodoSort {
  field: TodoSortField
  direction: SortDirection
}
