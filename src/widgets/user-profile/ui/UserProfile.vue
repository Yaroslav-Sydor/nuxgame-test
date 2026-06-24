<script setup lang="ts">
import { UserCard } from '~/entities/user'
import { useAuthStore } from '~/features/auth'

const auth = useAuthStore()
</script>

<template>
  <UserCard
    v-if="auth.user"
    :user="auth.user"
  />
</template>
