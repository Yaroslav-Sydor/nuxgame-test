<script setup lang="ts">
interface Props {
  label?: string
  type?: string
  placeholder?: string
  error?: string
  size?: 'md' | 'sm'
  reserveError?: boolean
  sanitize?: (value: string) => string
}

const props = withDefaults(defineProps<Props>(), {
  label: '',
  type: 'text',
  placeholder: '',
  error: '',
  size: 'md',
  reserveError: false,
  sanitize: undefined,
})

const model = defineModel<string>({ default: '' })

const inputId = useId()
const errorId = `${inputId}-error`

function onInput(event: Event): void {
  const target = event.target as HTMLInputElement
  const next = props.sanitize ? props.sanitize(target.value) : target.value

  if (next !== target.value)
    target.value = next

  model.value = next
}
</script>

<template>
  <div
    class="base-input"
    :class="`base-input--${size}`"
  >
    <label
      v-if="label"
      :for="inputId"
      class="base-input__label"
    >
      {{ label }}
    </label>

    <input
      :id="inputId"
      class="base-input__field"
      :class="{ 'base-input__field--error': error }"
      :type="type"
      :value="model"
      :placeholder="placeholder"
      :aria-invalid="Boolean(error)"
      :aria-describedby="error ? errorId : undefined"
      @input="onInput"
    >

    <p
      v-if="error || reserveError"
      :id="errorId"
      class="base-input__error"
      :class="{ 'base-input__error--reserved': !error }"
      role="alert"
    >
      {{ error }}
    </p>
  </div>
</template>

<style lang="scss" scoped>
@use '~/shared/styles/tokens' as *;
@use '~/shared/styles/mixins' as *;

.base-input {
  display: flex;
  flex-direction: column;
  gap: $space-1;

  &__label {
    font-size: $font-size-base;
    color: $color-text-muted;
  }

  &__field {
    width: 100%;
    padding: $space-3 $space-4;
    font-size: $font-size-base;
    background-color: $color-input-bg;
    border: 1px solid $color-border;
    border-radius: $radius-sm;
    transition: border-color 0.15s ease, box-shadow 0.15s ease;

    &:focus {
      border-color: $color-focus;
      outline: none;
      box-shadow: 0 0 0 2px rgba(47, 128, 237, 0.25);
    }

    &--error {
      border-color: $color-danger;
    }
  }

  &__error {
    min-height: calc(#{$font-size-sm} * #{$line-height-base});
    font-size: $font-size-sm;
    color: $color-danger;

    &--reserved {
      visibility: hidden;
    }
  }

  &--sm {
    .base-input__label {
      font-size: $font-size-sm;
      font-weight: $font-weight-medium;
    }

    .base-input__field {
      padding: $space-2 $space-3;
    }
  }
}
</style>
