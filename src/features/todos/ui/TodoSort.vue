<script setup lang="ts">
import { BaseSelect, type SelectOption } from '~/shared/ui'
import type { SortDirection, TodoSortField } from '~/entities/todo'
import { useTodosStore } from '~/features/todos'

const store = useTodosStore()

const fieldOptions: SelectOption<TodoSortField>[] = [
  { label: 'ID', value: 'id' },
  { label: 'Title', value: 'title' },
]

const directionOptions: SelectOption<SortDirection>[] = [
  { label: 'Asc ↑', value: 'asc' },
  { label: 'Desc ↓', value: 'desc' },
]
</script>

<template>
  <div class="todo-sort">
    <BaseSelect
      v-model="store.sortField"
      label="Sort by"
      :options="fieldOptions"
    />
    <BaseSelect
      v-model="store.sortDirection"
      label="Order"
      :options="directionOptions"
    />
  </div>
</template>

<style lang="scss" scoped>
@use '~/shared/styles/tokens' as *;
@use '~/shared/styles/mixins' as *;

.todo-sort {
  display: grid;
  grid-template-columns: 1fr;
  gap: $space-3;

  @include respond-to('mobile') {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
