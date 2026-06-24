<script setup lang="ts">
import { UserProfile } from '~/widgets/user-profile'
import { TodoBoard } from '~/widgets/todo-board'

definePageMeta({
  middleware: 'auth',
})
</script>

<template>
  <div class="dashboard">
    <UserProfile />
    <TodoBoard />
  </div>
</template>

<style lang="scss" scoped>
@use '~/shared/styles/tokens' as *;

.dashboard {
  display: flex;
  flex-direction: column;
  gap: $space-6;
  width: 100%;
  max-width: $container-max;
  padding: $space-8 $space-4;
  margin: 0 auto;
}
</style>
