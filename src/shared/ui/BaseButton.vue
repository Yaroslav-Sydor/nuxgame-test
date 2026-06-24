<script setup lang="ts">
import BaseSpinner from './BaseSpinner.vue'

interface Props {
  type?: 'button' | 'submit' | 'reset'
  variant?: 'primary' | 'ghost'
  size?: 'md' | 'sm'
  disabled?: boolean
  loading?: boolean
  block?: boolean
}

withDefaults(defineProps<Props>(), {
  type: 'button',
  variant: 'primary',
  size: 'md',
  disabled: false,
  loading: false,
  block: false,
})
</script>

<template>
  <button
    :type="type"
    class="base-button"
    :class="[
      `base-button--${variant}`,
      `base-button--${size}`,
      { 'base-button--block': block },
    ]"
    :disabled="disabled || loading"
  >
    <BaseSpinner v-if="loading" />
    <slot />
  </button>
</template>

<style lang="scss" scoped>
@use '~/shared/styles/tokens' as *;
@use '~/shared/styles/mixins' as *;

.base-button {
  @include flex-center;

  gap: $space-2;
  padding: $space-3 $space-5;
  font-size: $font-size-base;
  font-weight: $font-weight-medium;
  border: 1px solid transparent;
  border-radius: $radius-sm;
  transition: background-color 0.15s ease, opacity 0.15s ease;

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }

  &--sm {
    padding: $space-2 $space-4;
  }

  &--block {
    width: 100%;
  }

  &--primary {
    color: $color-text-invert;
    background-color: $color-primary;

    &:not(:disabled):hover {
      background-color: $color-primary-hover;
    }

    &:not(:disabled):active {
      background-color: $color-primary-active;
    }
  }

  &--ghost {
    color: $color-text;
    background-color: transparent;
    border: 1px solid $color-border;

    &:not(:disabled):hover {
      background-color: rgba(0, 0, 0, 0.05);
    }
  }
}
</style>
