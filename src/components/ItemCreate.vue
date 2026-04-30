<script setup lang="ts">
import { ref, computed } from 'vue'
import type { ItemType } from '../types/types.calendar';
import { useCalendarStore } from '../stores/stores.calendar';
import { formatedDate } from '../utils/date';
import { useRouter } from 'vue-router';

const calendarStore = useCalendarStore()
const router = useRouter()

const props = defineProps<{
  formatedDate: string
  itemType: ItemType
  title: string
  content: string
}>()

const localItemType = ref<ItemType>(props.itemType)
const localTitle = ref<string>(props.title)
const localContent = ref<string>(props.content)

const errors = ref<{
  title?: string
  content?: string
}>({})

const validate = (): boolean => {
  errors.value = {}

  if(!localTitle.value.trim()){
    errors.value.title = 'タイトルを入れてください'
  }

  if(!localContent.value.trim()){
    errors.value.content = '内容を入れてください'
  }

  return Object.keys(errors.value).length === 0
}

const emit = defineEmits<{
  (e: 'submit', payload: { type: ItemType, title: string, content: string }): void
}>()

const submitForm = () => {
  if(!validate()) return
  emit('submit', {
    type: localItemType.value,
    title: localTitle.value,
    content: localContent.value
  })
  localItemType.value = 'todo'
  localTitle.value = ''
  localContent.value = ''
  router.push('/')
}

const isInvalid = computed(()=>{
  return !localTitle.value.trim() || !localContent.value.trim()
})

</script>

<template>
  <h2>選択日:{{ formatedDate(calendarStore.selectedDate) }}</h2>
  <form class="item-form" @submit.prevent="submitForm">
    <select v-model="localItemType">
      <option value="todo">Todo</option>
      <option value="memo">Memo</option>
    </select>
    <input type="text" v-model="localTitle" />
    <p v-if="errors.title">{{ errors.title }}</p>
    <textarea v-model="localContent"></textarea>
    <p v-if="errors.content">{{ errors.content }}</p>
    <button type="submit" :disabled="isInvalid">送信</button>
  </form>
</template>