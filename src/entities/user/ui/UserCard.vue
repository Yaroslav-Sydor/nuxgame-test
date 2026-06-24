<script setup lang="ts">
import type { User } from '../model/types'

interface Props {
  user: User
}

const props = defineProps<Props>()

const details = computed(() => {
  const { email, phone, website, address, company } = props.user

  return [
    { label: 'Email', value: email },
    { label: 'Phone', value: phone },
    { label: 'Website', value: website },
    { label: 'City', value: address.city },
    { label: 'Zipcode', value: address.zipcode },
    { label: 'Company', value: company.name },
  ]
})
</script>

<template>
  <section class="user-card">
    <div class="user-card__head">
      <h2 class="user-card__name">
        {{ user.name }}
      </h2>
      <span class="user-card__username">@{{ user.username }}</span>
    </div>

    <dl class="user-card__grid">
      <div
        v-for="item in details"
        :key="item.label"
        class="user-card__row"
      >
        <dt class="user-card__label">
          {{ item.label }}
        </dt>
        <dd class="user-card__value">
          {{ item.value }}
        </dd>
      </div>
    </dl>
  </section>
</template>

<style lang="scss" scoped>
@use '~/shared/styles/tokens' as *;
@use '~/shared/styles/mixins' as *;

.user-card {
  padding: $space-6;
  background-color: $color-surface;
  border-radius: $radius-md;
  box-shadow: $shadow-card;

  &__head {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: $space-2 $space-3;
    margin-bottom: $space-5;
  }

  &__name {
    font-size: $font-size-xl;
    font-weight: $font-weight-bold;
  }

  &__username {
    font-size: $font-size-base;
    color: $color-text-muted;
  }

  &__grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: $space-3;

    @include respond-to('tablet') {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  &__row {
    display: flex;
    flex-direction: column;
    gap: $space-1;
  }

  &__label {
    font-size: $font-size-sm;
    color: $color-text-muted;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  &__value {
    font-size: $font-size-base;
    word-break: break-word;
  }
}
</style>
