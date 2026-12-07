<script setup lang="ts">
import { ref } from 'vue'

const email = ref('')
const password = ref('')
const confirmation = ref('')
const error = ref('')
const errorField = ref<'email' | 'password' | 'password_confirmation' | null>(null)
const sent = ref(false)
const submitting = ref(false)
const { createAccount } = useApi()
const { t } = useI18n()

async function submit() {
  if (submitting.value) return
  submitting.value = true
  error.value = ''
  errorField.value = null
  try {
    const result = await createAccount({
      email: email.value,
      password: password.value,
      password_confirmation: confirmation.value
    })
    if (result.ok) {
      sent.value = true
      return
    }
    error.value = result.message
    errorField.value = result.field
  } catch {
    // A failed request leaves the form and the typed values.
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <main class="phone">
    <p class="mark">{{ t('signUp.mark') }}</p>
    <div v-if="sent" class="confirm">
      <h1>{{ t('signUp.sent') }}</h1>
      <p class="email">{{ email }}</p>
      <div class="actions">
        <NuxtLink id="sign-in" class="primary" to="/sign-in">{{ t('confirm.signIn') }}</NuxtLink>
      </div>
    </div>
    <form v-else novalidate @submit.prevent="submit">
      <h1>{{ t('signUp.title') }}</h1>
      <p v-if="error && !errorField" class="notice" role="alert">{{ error }}</p>
      <label class="field">{{ t('signUp.email') }}
        <input id="email" v-model="email" type="email" autocomplete="email" :aria-invalid="errorField === 'email' || undefined">
        <p v-if="errorField === 'email'" class="error" role="alert">{{ error }}</p>
      </label>
      <label class="field">{{ t('signUp.password') }}
        <input id="password" v-model="password" type="password" autocomplete="new-password" :aria-invalid="errorField === 'password' || undefined">
        <p v-if="errorField === 'password'" class="error" role="alert">{{ error }}</p>
      </label>
      <label class="field">{{ t('signUp.confirmation') }}
        <input id="password-confirmation" v-model="confirmation" type="password" autocomplete="new-password" :aria-invalid="errorField === 'password_confirmation' || undefined">
        <p v-if="errorField === 'password_confirmation'" class="error" role="alert">{{ error }}</p>
      </label>
      <div class="actions">
        <button id="create-account" class="primary" type="submit" :disabled="submitting">{{ t('signUp.submit') }}</button>
      </div>
    </form>
  </main>
</template>
