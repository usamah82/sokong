<script setup lang="ts">
import { computed, ref } from 'vue'
import type { FamilyMember } from './MemberFields.vue'

const people = defineModel<FamilyMember[]>('people', { required: true })

const emit = defineEmits<{ back: [], next: [] }>()
const { t } = useI18n()

let nextKey = 0
const keys = ref<number[]>(people.value.map(() => nextKey++))
const open = ref<boolean[]>(people.value.map(person => person.name.trim() === ''))

const ready = computed(() => people.value.every((person) => person.name.trim() !== ''))

function summary(person: FamilyMember) {
  const parts = [ person.name.trim() ]
  if (person.age.trim() !== '') parts.push(person.age.trim())
  if (person.education) parts.push(t('wizard.members.inEducation'))
  return parts.join(', ')
}

function blankPerson(): FamilyMember {
  return {
    name: '',
    age: '',
    gender: 'unspecified',
    description: '',
    education: false,
    working: false,
    job: '',
    amount: ''
  }
}

function addPerson() {
  people.value = [ ...people.value, blankPerson() ]
  keys.value = [ ...keys.value, nextKey++ ]
  open.value = [ ...open.value, true ]
}

function removePerson(index: number) {
  people.value = people.value.filter((_, item) => item !== index)
  keys.value = keys.value.filter((_, item) => item !== index)
  open.value = open.value.filter((_, item) => item !== index)
}

function finish(index: number) {
  if (people.value[index]?.name.trim() === '') return
  open.value = open.value.map((item, position) => position === index ? false : item)
}

function edit(index: number) {
  open.value = open.value.map((item, position) => position === index ? true : item)
}
</script>

<template>
  <form novalidate @submit.prevent="ready && emit('next')">
    <h1>{{ t('wizard.members.title') }}</h1>
    <p v-if="people.length === 0" class="hint">{{ t('wizard.members.empty') }}</p>
    <template v-for="(person, index) in people" :key="keys[index]">
      <div v-if="!open[index]" class="row">
        <p :id="`member-${index}-summary`">{{ summary(person) }}</p>
        <button class="secondary" type="button" @click="edit(index)">{{ t('wizard.members.edit') }}</button>
        <button class="secondary" type="button" @click="removePerson(index)">{{ t('wizard.members.remove') }}</button>
      </div>
      <section v-else class="person">
        <h2 class="label">{{ t('wizard.members.person') }}</h2>
        <MemberFields v-model:person="people[index]" :scope="`member-${index}`" />
        <button class="secondary block" type="button" @click="finish(index)">{{ t('wizard.members.done') }}</button>
        <button class="secondary block" type="button" @click="removePerson(index)">{{ t('wizard.members.remove') }}</button>
      </section>
    </template>
    <button id="add-person" class="secondary block" type="button" @click="addPerson">{{ t('wizard.members.add') }}</button>
    <div class="actions">
      <button class="secondary" type="button" @click="emit('back')">{{ t('wizard.back') }}</button>
      <button class="primary" type="button" :disabled="!ready" @click="ready && emit('next')">{{ t('wizard.next') }}</button>
    </div>
  </form>
</template>
