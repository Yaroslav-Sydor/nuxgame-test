import { useHttp } from '~/shared/api'
import type { CreateTodoDto, TodoDto } from '../model/types'

export function getTodos(): Promise<TodoDto[]> {
  return useHttp().get<TodoDto[]>('/todos')
}

export function createTodo(dto: CreateTodoDto): Promise<TodoDto> {
  return useHttp().post<TodoDto>('/todos', { ...dto, completed: false })
}

export function patchTodo(id: number, fields: Partial<TodoDto>): Promise<TodoDto> {
  return useHttp().patch<TodoDto>(`/todos/${id}`, fields as Record<string, unknown>)
}

export function deleteTodo(id: number): Promise<void> {
  return useHttp().delete(`/todos/${id}`)
}
