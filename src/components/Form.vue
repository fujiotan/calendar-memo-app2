<script setup lang="ts">
import { ref } from 'vue'
import type { ItemType } from '../types/calendar';

const props = defineProps<{
  formatedDate: string
  label: string
  itemType: ItemType
  title: string
  content: string
}>()

const localTitle = ref<string>(props.title)
const localContent = ref<string>(props.content)
const localItemType = ref(props.itemType)

const emit = defineEmits<{
  (e: 'update:itemType', value: ItemType): void
  (e: 'update:title', value: string): void
  (e: 'update:content', value: string): void
  (e: 'submit', payload: { itemType: ItemType, title: string, content: string }): void
}>()
</script>

<template>
  <h2>選択日:{{ formatedDate }}</h2>
  <form class="item-form" @submit.prevent="emit('submit', {itemType: localItemType, title: localTitle, content: localContent})">
    <select v-model="localItemType">
      <option value="todo">Todo</option>
      <option value="memo">Memo</option>
    </select>
    <input type="text" v-model="localTitle" />
    <textarea v-model="localContent"></textarea>
    <button type="submit">{{ label === 'send' ? '送信' : '更新'}}</button>
  </form>
</template>