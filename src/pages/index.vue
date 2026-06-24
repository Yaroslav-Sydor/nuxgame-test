<script setup lang="ts">
import { LoginForm } from '~/widgets/login-form'
import { useAuthStore } from '~/features/auth'

const auth = useAuthStore()

onMounted(() => {
  if (auth.isAuthenticated)
    navigateTo('/dashboard')
})
</script>

<template>
  <LoginForm />
</template>
