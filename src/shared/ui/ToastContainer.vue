<script setup lang="ts">
import { useToasts } from '~/shared/lib'
import BaseToast from './BaseToast.vue'

const { toasts, remove } = useToasts()
</script>

<template>
  <Teleport to="body">
    <div
      class="toast-container"
      aria-live="polite"
    >
      <TransitionGroup name="toast">
        <BaseToast
          v-for="toast in toasts"
          :key="toast.id"
          :type="toast.type"
          :message="toast.message"
          @close="remove(toast.id)"
        />
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<style lang="scss" scoped>
@use '~/shared/styles/tokens' as *;

.toast-container {
  position: fixed;
  top: $space-4;
  right: $space-4;
  z-index: $z-overlay;
  display: flex;
  flex-direction: column;
  gap: $space-2;
  width: min(360px, calc(100vw - #{$space-8}));
  pointer-events: none;

  :deep(.base-toast) {
    pointer-events: auto;
  }
}

.toast-enter-active,
.toast-leave-active {
  transition: transform 0.25s ease, opacity 0.25s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(20px);
}
</style>
