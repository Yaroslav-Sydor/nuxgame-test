import { useAuthStore } from '~/features/auth'

export default defineNuxtRouteMiddleware(() => {
  const auth = useAuthStore()

  if (!auth.isAuthenticated)
    return navigateTo('/')
})
