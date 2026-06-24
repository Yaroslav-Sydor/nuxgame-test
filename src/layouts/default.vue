<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '~/features/auth'

const auth = useAuthStore()
const route = useRoute()

const isMenuOpen = ref(false)

function closeMenu(): void {
  isMenuOpen.value = false
}

function onKeydown(event: KeyboardEvent): void {
  if (event.key === 'Escape')
    closeMenu()
}

watch(() => route.path, closeMenu)

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <div class="layout">
    <header class="layout__header">
      <div class="layout__bar">
        <span class="layout__brand">NuxGame</span>

        <template v-if="auth.isAuthenticated">
          <button
            type="button"
            class="layout__burger"
            :aria-expanded="isMenuOpen"
            aria-controls="main-nav"
            :aria-label="isMenuOpen ? 'Close menu' : 'Open menu'"
            @click="isMenuOpen = !isMenuOpen"
          >
            <Icon :name="isMenuOpen ? 'ion:close' : 'ion:menu'" />
          </button>

          <nav
            id="main-nav"
            class="layout__nav"
            :class="{ 'layout__nav--open': isMenuOpen }"
          >
            <NuxtLink
              to="/dashboard"
              class="layout__link"
            >
              Dashboard
            </NuxtLink>
            <NuxtLink
              to="/favorites"
              class="layout__link"
            >
              Favorites
            </NuxtLink>

            <button
              type="button"
              class="layout__logout"
              @click="auth.logout()"
            >
              Logout
            </button>
          </nav>
        </template>
      </div>

      <div
        v-if="isMenuOpen"
        class="layout__overlay"
        @click="closeMenu"
      />
    </header>

    <main class="layout__main">
      <slot />
    </main>

    <footer class="layout__footer" />
  </div>
</template>

<style lang="scss" scoped>
@use '~/shared/styles/tokens' as *;
@use '~/shared/styles/mixins' as *;

.layout {
  display: flex;
  flex-direction: column;
  min-height: 100%;

  &__header {
    position: sticky;
    top: 0;
    z-index: $z-header;
    height: $header-height;
    background-color: $color-surface-dark;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
  }

  &__bar {
    position: relative;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 100%;
    max-width: $container-max;
    padding: 0 $space-4;
    margin: 0 auto;
  }

  &__brand {
    flex-shrink: 0;
    font-weight: $font-weight-bold;
    color: $color-text-invert;
    letter-spacing: 0.5px;
  }

  &__burger {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    font-size: 1.6rem;
    color: $color-text-invert;
    border-radius: $radius-sm;

    &:hover {
      background-color: rgba(255, 255, 255, 0.1);
    }
  }

  &__overlay {
    position: fixed;
    inset: $header-height 0 0;
    z-index: 1;
  }

  &__nav {
    position: absolute;
    top: $header-height;
    right: 0;
    left: 0;
    z-index: 2;
    display: none;
    flex-direction: column;
    gap: $space-1;
    padding: $space-2;
    background-color: $color-surface-dark;
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.25);

    &--open {
      display: flex;
    }
  }

  &__link {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 0 $space-3;
    font-size: $font-size-sm;
    color: $color-text-invert;
    border-radius: $radius-sm;
    transition: background-color 0.15s ease;

    &:hover {
      background-color: rgba(255, 255, 255, 0.1);
    }

    &.router-link-active {
      background-color: rgba(255, 255, 255, 0.18);
    }
  }

  &__logout {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 0 $space-3;
    font-size: $font-size-sm;
    color: $color-text-invert;
    border: 1px solid rgba(255, 255, 255, 0.4);
    border-radius: $radius-sm;
    transition: background-color 0.15s ease;

    &:hover {
      background-color: rgba(255, 255, 255, 0.1);
    }
  }

  @include respond-to('tablet') {
    .layout__burger,
    .layout__overlay {
      display: none;
    }

    .layout__nav {
      position: static;
      display: flex;
      flex-direction: row;
      gap: $space-2;
      align-items: center;
      padding: 0;
      background: none;
      box-shadow: none;
    }
  }

  &__main {
    display: flex;
    flex: 1;
    flex-direction: column;
  }

  &__footer {
    height: $footer-height;
    background-color: $color-surface-dark;
  }
}
</style>
