<script setup lang="ts">
interface Props {
  size?: string
}

withDefaults(defineProps<Props>(), {
  size: '1em',
})
</script>

<template>
  <span
    class="base-spinner"
    :style="{ width: size, height: size }"
    role="status"
    aria-label="Loading"
  />
</template>

<style lang="scss" scoped>
.base-spinner {
  display: inline-block;
  border: 2px solid currentcolor;
  border-top-color: transparent;
  border-radius: 50%;
  animation: base-spinner-spin 0.6s linear infinite;
}

@keyframes base-spinner-spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
