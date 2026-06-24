<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, useId, watch } from 'vue'

interface Props {
  title?: string
}

withDefaults(defineProps<Props>(), {
  title: '',
})

const emit = defineEmits<{
  close: []
}>()

const open = defineModel<boolean>('open', { default: false })

const titleId = useId()
const dialogEl = ref<HTMLElement | null>(null)
let lastFocused: HTMLElement | null = null

function close(): void {
  open.value = false
  emit('close')
}

function onKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape')
    close()
}

watch(open, async (isOpen) => {
  if (typeof document === 'undefined')
    return

  if (isOpen) {
    lastFocused = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    await nextTick()
    dialogEl.value?.focus()
  }
  else {
    document.body.style.overflow = ''
    lastFocused?.focus()
  }
})

onBeforeUnmount(() => {
  if (typeof document !== 'undefined')
    document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="base-modal"
      @click.self="close"
      @keydown="onKeydown"
    >
      <div
        ref="dialogEl"
        class="base-modal__dialog"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="title ? titleId : undefined"
        tabindex="-1"
      >
        <header
          v-if="title"
          class="base-modal__header"
        >
          <h2
            :id="titleId"
            class="base-modal__title"
          >
            {{ title }}
          </h2>
          <button
            type="button"
            class="base-modal__close"
            aria-label="Close dialog"
            @click="close"
          >
            <Icon name="ion:close" />
          </button>
        </header>

        <div class="base-modal__body">
          <slot />
        </div>

        <footer
          v-if="$slots.footer"
          class="base-modal__footer"
        >
          <slot name="footer" />
        </footer>
      </div>
    </div>
  </Teleport>
</template>

<style lang="scss" scoped>
@use '~/shared/styles/tokens' as *;
@use '~/shared/styles/mixins' as *;

.base-modal {
  @include flex-center;

  position: fixed;
  inset: 0;
  z-index: $z-overlay;
  padding: $space-4;
  background-color: rgba(0, 0, 0, 0.5);

  &__dialog {
    width: 100%;
    max-width: 420px;
    background-color: $color-surface;
    border-radius: $radius-md;
    box-shadow: $shadow-card;
    outline: none;
  }

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: $space-3;
    padding: $space-4 $space-5;
    border-bottom: 1px solid $color-border;
  }

  &__title {
    font-size: $font-size-md;
    font-weight: $font-weight-bold;
    color: $color-text;
  }

  &__close {
    display: inline-flex;
    align-items: center;
    font-size: 1.35rem;
    color: $color-text-muted;

    &:hover {
      color: $color-text;
    }
  }

  &__body {
    padding: $space-5;
  }

  &__footer {
    display: flex;
    justify-content: flex-end;
    gap: $space-3;
    padding: $space-4 $space-5;
    border-top: 1px solid $color-border;
  }
}
</style>
