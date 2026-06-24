<script setup lang="ts">
import { reactive, ref } from 'vue'
import { BaseButton, BaseInput } from '~/shared/ui'
import { isLettersOnly, isValidPhone, sanitizeLetters, sanitizePhone } from '~/shared/lib'
import { useAuthStore } from '~/features/auth'

const auth = useAuthStore()

const form = reactive({ username: '', phone: '' })
const errors = reactive({ username: '', phone: '' })
const loginError = ref('')
const isSubmitting = ref(false)

function validate(): boolean {
  errors.username = isLettersOnly(form.username) ? '' : 'Username must contain letters only'
  errors.phone = isValidPhone(form.phone) ? '' : 'Enter a valid phone number'

  return !errors.username && !errors.phone
}

async function onSubmit(): Promise<void> {
  loginError.value = ''

  if (!validate())
    return

  isSubmitting.value = true

  try {
    const success = await auth.login(form.username, form.phone)

    if (success)
      await navigateTo('/dashboard')
    else
      loginError.value = 'Login error'
  }
  catch {
    loginError.value = 'Something went wrong. Please try again.'
  }
  finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <section class="login">
    <div class="login__card">
      <header class="login__header">
        <h1 class="login__heading">
          Sign in
        </h1>
      </header>

      <form
        class="login__body"
        novalidate
        @submit.prevent="onSubmit"
      >
        <BaseInput
          v-model="form.username"
          label="Username"
          placeholder="Username"
          :sanitize="sanitizeLetters"
          :error="errors.username"
        />

        <BaseInput
          v-model="form.phone"
          label="Phone number"
          placeholder="Phone Number"
          :sanitize="sanitizePhone"
          :error="errors.phone"
        />

        <p
          v-if="loginError"
          class="login__alert"
          role="alert"
        >
          {{ loginError }}
        </p>

        <BaseButton
          type="submit"
          block
          :loading="isSubmitting"
        >
          Login
        </BaseButton>
      </form>
    </div>
  </section>
</template>

<style lang="scss" scoped>
@use '~/shared/styles/tokens' as *;
@use '~/shared/styles/mixins' as *;

.login {
  @include flex-center;

  flex: 1;
  padding: $space-8 $space-4;

  &__card {
    width: 100%;
    max-width: $card-width;
    overflow: hidden;
    background-color: $color-card;
    border-radius: $radius-md;
    box-shadow: $shadow-card;
  }

  &__header {
    padding: $space-4;
    text-align: center;
    background-color: $color-card-header;
  }

  &__heading {
    font-size: $font-size-md;
    font-weight: $font-weight-medium;
    color: $color-text;
  }

  &__body {
    display: flex;
    flex-direction: column;
    gap: $space-4;
    padding: $space-6;
  }

  &__alert {
    padding: $space-2 $space-3;
    font-size: $font-size-base;
    color: $color-text-invert;
    background-color: $color-danger;
    border-radius: $radius-sm;
  }
}
</style>
