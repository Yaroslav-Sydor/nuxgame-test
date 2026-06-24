import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { getUsers, type User } from '~/entities/user'
import { isSamePhone, readJson, removeItem, writeJson } from '~/shared/lib'

const STORAGE_KEY = 'auth:user'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(readJson<User | null>(STORAGE_KEY, null))
  const isAuthenticated = computed(() => user.value !== null)

  async function login(username: string, phone: string): Promise<boolean> {
    const users = await getUsers()

    const matched = users.find(
      candidate =>
        candidate.username === username.trim()
        && isSamePhone(candidate.phone, phone),
    )

    if (!matched)
      return false

    user.value = matched
    writeJson(STORAGE_KEY, matched)
    return true
  }

  function logout(): void {
    user.value = null
    removeItem(STORAGE_KEY)
    navigateTo('/')
  }

  return { user, isAuthenticated, login, logout }
})
