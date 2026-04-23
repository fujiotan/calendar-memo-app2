<script setup lang="ts">
import type { Memo } from '../types/calendar.ts'

defineProps<{
  filteredDate: string
  filteredDateItems: Memo[]
}>()

const emit = defineEmits<{
  (e: 'delete', value: number): void,
  (e: 'edit', payload: {
    id: number
    title: string
    content: string
  }): void
}>()

</script>

<template>
  <div>
    <h2 class="item-header">{{ filteredDate }}の予定</h2>
    <hr>
    <ul class="item-list" v-if="filteredDateItems.length > 0">
      <li v-for="item in filteredDateItems" :key="item.id">
        ［{{ item.type === 'memo' ? 'メモ' : '予定' }}］
        {{ item.title }}
        <button @click="emit('delete', item.id)">削除</button>
        <button @click="emit('edit', { id: item.id, title: item.title, content: item.content })">編集</button>
      </li>
    </ul>
    <p v-else>予定はありません</p>
  </div> 
</template>