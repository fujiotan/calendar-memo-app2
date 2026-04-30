<script setup lang="ts">
import { ref } from 'vue'
import { useCalendarStore } from '../stores/stores.calendar';

import type { Memo, editMemo, ItemType } from '../types/types.calendar' 

const calendarStore = useCalendarStore()

const props = defineProps<{
  item: Memo
  formatedDate: string
}>()

const emit = defineEmits<{
  (e: 'submit', payload: editMemo): void
}>()

const localItemType = ref<ItemType>(props.item.type)
const localTitle = ref<string>(props.item.title)
const localContent = ref<string>(props.item.content)

const submitForm = () => {
  emit('submit', {
    id: props.item.id,
    type: localItemType.value,
    title: localTitle.value,
    content: localContent.value
  })
}
</script>

<template>
  <h2>選択日:{{ props.formatedDate }}</h2>
  <form class="item-form" @submit.prevent="submitForm">
    <select v-model="localItemType">
      <option value="todo">Todo</option>
      <option value="memo">Memo</option>
    </select>
    <input type="text" v-model="localTitle" />
    <textarea v-model="localContent"></textarea>
    <button type="submit">更新</button>
  </form>
</template>