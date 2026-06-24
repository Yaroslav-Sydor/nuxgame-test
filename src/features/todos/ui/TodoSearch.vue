<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue'
import { BaseInput } from '~/shared/ui'
import { debounce } from '~/shared/lib'
import { useTodosStore } from '~/features/todos'

const store = useTodosStore()

const query = ref(store.search)

const applySearch = debounce((value: string) => {
  store.search = value
}, 300)

watch(query, value => applySearch(value))

onBeforeUnmount(() => applySearch.cancel())
</script>

<template>
  <div class="todo-search">
    <BaseInput
      v-model="query"
      size="sm"
      label="Search by title"
      placeholder="Type to search…"
    />
  </div>
</template>

<style lang="scss" scoped>
.todo-search {
  width: 100%;
}
</style>
