import { useHttp } from '~/shared/api'
import type { User } from '../model/types'

export function getUsers(): Promise<User[]> {
  return useHttp().get<User[]>('/users')
}
