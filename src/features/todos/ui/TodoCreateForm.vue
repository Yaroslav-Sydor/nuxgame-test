<script setup lang="ts">
import { reactive, ref } from 'vue'
import { BaseButton, BaseInput } from '~/shared/ui'
import { sanitizeDigits } from '~/shared/lib'
import { useTodosStore } from '~/features/todos'

const store = useTodosStore()

const form = reactive({ userId: '', title: '' })
const errors = reactive({ userId: '', title: '' })
const isSubmitting = ref(false)

function validate(): boolean {
  errors.userId = /^\d+$/.test(form.userId) ? '' : 'Enter a numeric User ID'
  errors.title = form.title.trim().length > 0 ? '' : 'Title is required'

  return !errors.userId && !errors.title
}

async function onSubmit(): Promise<void> {
  if (!validate())
    return

  isSubmitting.value = true

  try {
    await store.addTodo({ userId: Number(form.userId), title: form.title.trim() })
    form.userId = ''
    form.title = ''
  }
  catch {
    errors.title = 'Failed to create todo. Please try again.'
  }
  finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <form
    class="todo-create"
    novalidate
    @submit.prevent="onSubmit"
  >
    <h3 class="todo-create__title">
      Create todo
    </h3>

    <div class="todo-create__row">
      <BaseInput
        v-model="form.userId"
        size="sm"
        reserve-error
        class="todo-create__user"
        label="User ID"
        placeholder="e.g. 1"
        :sanitize="sanitizeDigits"
        :error="errors.userId"
      />
      <BaseInput
        v-model="form.title"
        size="sm"
        reserve-error
        label="Title"
        placeholder="What needs to be done?"
        :error="errors.title"
      />
      <BaseButton
        type="submit"
        size="sm"
        class="todo-create__add"
        :loading="isSubmitting"
      >
        Add
      </BaseButton>
    </div>
  </form>
</template>

<style lang="scss" scoped>
@use '~/shared/styles/tokens' as *;
@use '~/shared/styles/mixins' as *;

.todo-create {
  display: flex;
  flex-direction: column;
  gap: $space-4;
  padding: $space-5;
  background-color: $color-surface;
  border-radius: $radius-md;

  &__title {
    font-size: $font-size-md;
    font-weight: $font-weight-bold;
  }

  &__row {
    display: grid;
    grid-template-columns: 1fr;
    gap: $space-3;

    @include respond-to('tablet') {
      grid-template-columns: 150px 1fr 120px;
      align-items: start;
    }
  }

  &__add {
    width: 100%;

    @include respond-to('tablet') {
      margin-top: calc(#{$font-size-sm} * #{$line-height-base} + #{$space-1});
    }
  }
}
</style>
