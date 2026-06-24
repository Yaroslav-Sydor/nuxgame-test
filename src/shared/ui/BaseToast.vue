<script setup lang="ts">
import type { ToastType } from '~/shared/lib'

interface Props {
  type: ToastType
  message: string
}

defineProps<Props>()

const emit = defineEmits<{
  close: []
}>()
</script>

<template>
  <div
    class="base-toast"
    :class="`base-toast--${type}`"
    role="alert"
  >
    <Icon
      class="base-toast__icon"
      :name="type === 'success' ? 'ion:checkmark-circle' : 'ion:alert-circle'"
    />
    <p class="base-toast__message">
      {{ message }}
    </p>
    <button
      type="button"
      class="base-toast__close"
      aria-label="Dismiss notification"
      @click="emit('close')"
    >
      <Icon name="ion:close" />
    </button>
  </div>
</template>

<style lang="scss" scoped>
@use '~/shared/styles/tokens' as *;

.base-toast {
  display: flex;
  gap: $space-3;
  align-items: center;
  width: 100%;
  padding: $space-3 $space-4;
  color: $color-text-invert;
  border-radius: $radius-sm;
  box-shadow: $shadow-card;

  &--success {
    background-color: $color-primary;
  }

  &--error {
    background-color: $color-danger;
  }

  &__icon {
    flex-shrink: 0;
    font-size: 1.35rem;
  }

  &__message {
    flex: 1;
    font-size: $font-size-base;
    word-break: break-word;
  }

  &__close {
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    font-size: 1.1rem;
    color: inherit;
    opacity: 0.8;

    &:hover {
      opacity: 1;
    }
  }
}
</style>
