<script setup lang="ts">
import { computed } from 'vue'
import { BaseSelect, type SelectOption } from '~/shared/ui'
import type { TodoStatusFilter, UserIdFilter } from '~/entities/todo'
import { useTodosStore } from '~/features/todos'

const store = useTodosStore()

const statusOptions: SelectOption<TodoStatusFilter>[] = [
  { label: 'All', value: 'all' },
  { label: 'Completed', value: 'completed' },
  { label: 'Uncompleted', value: 'uncompleted' },
  { label: 'Favorites', value: 'favorites' },
]

const userOptions = computed<SelectOption<UserIdFilter>[]>(() => [
  { label: 'All Users', value: 'all' },
  ...store.userIdOptions.map(id => ({ label: `User ${id}`, value: id })),
])
</script>

<template>
  <div class="todo-filters">
    <BaseSelect
      v-model="store.status"
      label="Status"
      :options="statusOptions"
    />
    <BaseSelect
      v-model="store.userId"
      label="User ID"
      :options="userOptions"
    />
  </div>
</template>

<style lang="scss" scoped>
@use '~/shared/styles/tokens' as *;
@use '~/shared/styles/mixins' as *;

.todo-filters {
  display: grid;
  grid-template-columns: 1fr;
  gap: $space-3;

  @include respond-to('mobile') {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
