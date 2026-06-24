<script setup lang="ts" generic="T extends string | number">
export interface SelectOption<V extends string | number> {
  label: string
  value: V
}

interface Props {
  label?: string
  options: SelectOption<T>[]
}

const props = defineProps<Props>()

const model = defineModel<T>({ required: true })

const selectId = useId()

function onChange(event: Event): void {
  const raw = (event.target as HTMLSelectElement).value
  const match = props.options.find(option => String(option.value) === raw)

  if (match)
    model.value = match.value
}
</script>

<template>
  <div class="base-select">
    <label
      v-if="label"
      :for="selectId"
      class="base-select__label"
    >
      {{ label }}
    </label>

    <div class="base-select__control">
      <select
        :id="selectId"
        class="base-select__field"
        :value="model"
        @change="onChange"
      >
        <option
          v-for="option in options"
          :key="String(option.value)"
          :value="option.value"
        >
          {{ option.label }}
        </option>
      </select>

      <Icon
        name="ion:chevron-down"
        class="base-select__chevron"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '~/shared/styles/tokens' as *;

.base-select {
  display: flex;
  flex-direction: column;
  gap: $space-1;

  &__label {
    font-size: $font-size-sm;
    font-weight: $font-weight-medium;
    color: $color-text-muted;
  }

  &__control {
    position: relative;
    display: flex;
  }

  &__field {
    appearance: none;
    width: 100%;
    padding: $space-2 $space-3;
    padding-right: $space-8;
    font-size: $font-size-base;
    background-color: $color-input-bg;
    border: 1px solid $color-border;
    border-radius: $radius-sm;

    &:focus {
      border-color: $color-focus;
      outline: none;
    }
  }

  &__chevron {
    position: absolute;
    top: 50%;
    right: $space-3;
    transform: translateY(-50%);
    font-size: 1rem;
    color: $color-text-muted;
    pointer-events: none;
  }
}
</style>
