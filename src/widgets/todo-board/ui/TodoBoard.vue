<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { TodoItem } from '~/entities/todo'
import { TodoCreateForm, TodoFilters, TodoSearch, TodoSort, useTodosStore } from '~/features/todos'
import { BaseSpinner } from '~/shared/ui'
import { useInfiniteScroll } from '~/shared/lib'

const PAGE_SIZE = 30

const store = useTodosStore()
const { visibleTodos, isLoading, error, pendingIds } = storeToRefs(store)

const page = ref(1)
const pagedTodos = computed(() => visibleTodos.value.slice(0, page.value * PAGE_SIZE))
const hasMore = computed(() => pagedTodos.value.length < visibleTodos.value.length)

const sentinel = ref<HTMLElement | null>(null)

function loadMore(): void {
  if (hasMore.value)
    page.value += 1
}

watch(
  () => [store.status, store.userId, store.search, store.sortField, store.sortDirection],
  () => {
    page.value = 1
  },
)

useInfiniteScroll(sentinel, loadMore)

onMounted(() => {
  store.fetchTodos()
})
</script>

<template>
  <section class="todo-board">
    <header class="todo-board__head">
      <h2 class="todo-board__title">
        Todo list
      </h2>
      <span class="todo-board__count">{{ visibleTodos.length }} shown</span>
    </header>

    <TodoCreateForm />

    <div class="todo-board__controls">
      <TodoFilters />
      <TodoSort />
    </div>

    <div class="todo-board__search">
      <TodoSearch />
    </div>

    <p
      v-if="isLoading"
      class="todo-board__state"
    >
      Loading todos…
    </p>

    <p
      v-else-if="error"
      class="todo-board__state todo-board__state--error"
    >
      {{ error }}
    </p>

    <p
      v-else-if="visibleTodos.length === 0"
      class="todo-board__state"
    >
      No todos match the current filters.
    </p>

    <template v-else>
      <ul class="todo-board__list">
        <TodoItem
          v-for="todo in pagedTodos"
          :key="todo.id"
          :todo="todo"
          :pending="pendingIds.has(todo.id)"
          @toggle-favorite="store.toggleFavorite"
          @toggle-complete="store.toggleComplete"
          @update="payload => store.updateTitle(payload.id, payload.title)"
          @remove="store.removeTodo"
        />
      </ul>

      <div
        v-if="hasMore"
        ref="sentinel"
        class="todo-board__sentinel"
      >
        <BaseSpinner />
        <span>Loading more…</span>
      </div>
    </template>
  </section>
</template>

<style lang="scss" scoped>
@use '~/shared/styles/tokens' as *;
@use '~/shared/styles/mixins' as *;

.todo-board {
  display: flex;
  flex-direction: column;
  gap: $space-5;

  &__head {
    display: flex;
    flex-wrap: wrap;
    gap: $space-2 $space-3;
    align-items: baseline;
  }

  &__title {
    font-size: $font-size-lg;
    font-weight: $font-weight-bold;
    color: $color-text-invert;
  }

  &__count {
    font-size: $font-size-sm;
    color: $color-text-invert;
  }

  &__controls {
    display: grid;
    grid-template-columns: 1fr;
    gap: $space-4;
    padding: $space-5;
    background-color: $color-surface;
    border-radius: $radius-md;

    @include respond-to('tablet') {
      grid-template-columns: 2fr 1fr;
      align-items: end;
    }
  }

  &__search {
    padding: $space-5;
    background-color: $color-surface;
    border-radius: $radius-md;
  }

  &__state {
    padding: $space-5;
    color: $color-text-invert;
    text-align: center;
    background-color: rgba(0, 0, 0, 0.15);
    border-radius: $radius-md;

    &--error {
      background-color: $color-danger;
    }
  }

  &__list {
    display: grid;
    grid-template-columns: 1fr;
    gap: $space-2;

    @include respond-to('tablet') {
      grid-template-columns: 1fr 1fr;
    }
  }

  &__sentinel {
    display: flex;
    gap: $space-2;
    align-items: center;
    justify-content: center;
    padding: $space-4;
    margin-top: $space-2;
    font-size: $font-size-sm;
    color: $color-text-invert;
    opacity: 0.8;
  }
}
</style>
