<script setup lang="ts">
import { ref } from 'vue'
import { BaseButton, BaseInput, BaseModal, BaseSpinner } from '~/shared/ui'
import type { Todo } from '../model/types'

interface Props {
  todo: Todo
  pending?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  pending: false,
})

const emit = defineEmits<{
  toggleFavorite: [id: number]
  toggleComplete: [id: number]
  update: [payload: { id: number, title: string }]
  remove: [id: number]
}>()

const isEditOpen = ref(false)
const isConfirmOpen = ref(false)
const draft = ref('')
const editError = ref('')

function openEdit(): void {
  draft.value = props.todo.title
  editError.value = ''
  isEditOpen.value = true
}

function saveEdit(): void {
  const title = draft.value.trim()

  if (!title) {
    editError.value = 'Title is required'
    return
  }

  if (title !== props.todo.title)
    emit('update', { id: props.todo.id, title })

  isEditOpen.value = false
}

function confirmRemove(): void {
  emit('remove', props.todo.id)
  isConfirmOpen.value = false
}
</script>

<template>
  <li
    class="todo-item"
    :class="{ 'todo-item--completed': todo.completed, 'todo-item--pending': pending }"
  >
    <button
      type="button"
      class="todo-item__status"
      :class="todo.completed ? 'todo-item__status--done' : 'todo-item__status--pending'"
      :aria-pressed="todo.completed"
      :aria-label="todo.completed ? 'Mark as uncompleted' : 'Mark as completed'"
      :disabled="pending"
      @click="emit('toggleComplete', todo.id)"
    >
      <BaseSpinner v-if="pending" />
      <Icon
        v-else
        :name="todo.completed ? 'ion:checkmark-circle' : 'ion:ellipse-outline'"
      />
    </button>

    <div class="todo-item__body">
      <p class="todo-item__title">
        {{ todo.title }}
      </p>
      <span class="todo-item__meta">User #{{ todo.userId }} · Todo #{{ todo.id }}</span>
    </div>

    <div class="todo-item__actions">
      <button
        type="button"
        class="todo-item__edit-btn"
        aria-label="Edit todo"
        :disabled="pending"
        @click="openEdit"
      >
        <Icon name="ion:create-outline" />
      </button>

      <button
        type="button"
        class="todo-item__fav"
        :class="{ 'todo-item__fav--active': todo.isFavorite }"
        :aria-pressed="todo.isFavorite"
        :aria-label="todo.isFavorite ? 'Remove from favorites' : 'Add to favorites'"
        @click="emit('toggleFavorite', todo.id)"
      >
        <Icon :name="todo.isFavorite ? 'ion:star' : 'ion:star-outline'" />
      </button>

      <button
        type="button"
        class="todo-item__delete"
        aria-label="Delete todo"
        :disabled="pending"
        @click="isConfirmOpen = true"
      >
        <Icon name="ion:trash-outline" />
      </button>
    </div>

    <BaseModal
      v-model:open="isEditOpen"
      title="Edit todo"
    >
      <BaseInput
        v-model="draft"
        label="Title"
        placeholder="What needs to be done?"
        :error="editError"
        @keydown.enter="saveEdit"
      />

      <template #footer>
        <BaseButton
          variant="ghost"
          @click="isEditOpen = false"
        >
          Cancel
        </BaseButton>
        <BaseButton @click="saveEdit">
          Save
        </BaseButton>
      </template>
    </BaseModal>

    <BaseModal
      v-model:open="isConfirmOpen"
      title="Delete todo"
    >
      <p class="todo-item__confirm-text">
        Delete “{{ todo.title }}”? This action cannot be undone.
      </p>

      <template #footer>
        <BaseButton
          variant="ghost"
          @click="isConfirmOpen = false"
        >
          Cancel
        </BaseButton>
        <BaseButton @click="confirmRemove">
          Delete
        </BaseButton>
      </template>
    </BaseModal>
  </li>
</template>

<style lang="scss" scoped>
@use '~/shared/styles/tokens' as *;

.todo-item {
  display: flex;
  gap: $space-3;
  align-items: center;
  padding: $space-3 $space-4;
  background-color: $color-input-bg;
  border: 1px solid $color-border;
  border-radius: $radius-sm;

  content-visibility: auto;
  contain-intrinsic-size: auto 64px;

  &--completed &__title {
    color: $color-text-muted;
    text-decoration: line-through;
  }

  &--pending {
    opacity: 0.65;
  }

  &__status {
    display: inline-flex;
    flex-shrink: 0;
    font-size: 1.4rem;
    line-height: 1;
    cursor: pointer;
    transition: transform 0.1s ease, opacity 0.15s ease;

    &:hover {
      opacity: 0.75;
      transform: scale(1.15);
    }

    &:disabled {
      cursor: not-allowed;
    }

    &--done {
      color: $color-success;
    }

    &--pending {
      color: $color-text-muted;
    }
  }

  &__body {
    display: flex;
    flex-direction: column;
    gap: $space-1;
    min-width: 0;
    flex: 1;
  }

  &__title {
    font-size: $font-size-base;
    word-break: break-word;
  }

  &__meta {
    font-size: $font-size-sm;
    color: $color-text-muted;
  }

  &__actions {
    display: flex;
    gap: $space-1;
    align-items: center;
    flex-shrink: 0;
  }

  &__edit-btn,
  &__fav,
  &__delete {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2rem;
    height: 2rem;
    font-size: 1.25rem;
    line-height: 1;
    color: $color-text-muted;
    border-radius: $radius-sm;
    transition: color 0.15s ease, background-color 0.15s ease, transform 0.1s ease;

    &:disabled {
      cursor: not-allowed;
      opacity: 0.5;
    }
  }

  &__edit-btn {
    &:hover {
      color: $color-focus;
      background-color: rgba(47, 128, 237, 0.08);
    }
  }

  &__fav {
    font-size: 1.35rem;

    &:hover {
      background-color: rgba(245, 166, 35, 0.12);
    }

    &--active {
      color: #f5a623;
    }
  }

  &__delete {
    &:hover {
      color: $color-danger;
      background-color: rgba(192, 57, 43, 0.08);
    }
  }

  &__confirm-text {
    font-size: $font-size-base;
    color: $color-text;
  }
}
</style>
