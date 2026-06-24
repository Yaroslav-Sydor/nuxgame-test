<script setup lang="ts">
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { TodoItem } from '~/entities/todo'
import { useTodosStore } from '~/features/todos'

definePageMeta({
  middleware: 'auth',
})

useSeoMeta({
  title: 'Favorites · NuxGame Test Task',
  description: 'Your favorite todos, kept in one place.',
})

const store = useTodosStore()
const { favoriteTodos, isLoading, error, pendingIds } = storeToRefs(store)

onMounted(() => {
  store.fetchTodos()
})
</script>

<template>
  <div class="favorites">
    <header class="favorites__head">
      <h2 class="favorites__title">
        Favorites
      </h2>
      <span class="favorites__count">{{ favoriteTodos.length }} saved</span>
    </header>

    <p
      v-if="isLoading"
      class="favorites__state"
    >
      Loading todos…
    </p>

    <p
      v-else-if="error"
      class="favorites__state favorites__state--error"
    >
      {{ error }}
    </p>

    <p
      v-else-if="favoriteTodos.length === 0"
      class="favorites__state"
    >
      No favorites yet. Tap the star on any todo to save it here.
    </p>

    <ul
      v-else
      class="favorites__list"
    >
      <TodoItem
        v-for="todo in favoriteTodos"
        :key="todo.id"
        :todo="todo"
        :pending="pendingIds.has(todo.id)"
        @toggle-favorite="store.toggleFavorite"
        @toggle-complete="store.toggleComplete"
        @update="payload => store.updateTitle(payload.id, payload.title)"
        @remove="store.removeTodo"
      />
    </ul>
  </div>
</template>

<style lang="scss" scoped>
@use '~/shared/styles/tokens' as *;
@use '~/shared/styles/mixins' as *;

.favorites {
  display: flex;
  flex-direction: column;
  gap: $space-5;
  width: 100%;
  max-width: $container-max;
  padding: $space-8 $space-4;
  margin: 0 auto;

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

  &__state {
    min-height: 64px;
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
}
</style>
