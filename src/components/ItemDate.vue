<script setup lang="ts">
import { formatedDate } from '../utils/date';
import type { Memo } from '../types/types.calendar'


const props = defineProps<{
  selectedDate: Date | null
  filteredDateItems: Memo[]
}>()

const emit = defineEmits<{
  (e: 'detail', value: number): void,
  (e: 'edit', payload: {
    id: number
    title: string
    content: string
  }): void
}>()
</script>

<template>
  <div>
    <h2 class="item-header">{{ formatedDate(props.selectedDate) }}の予定</h2>
    <hr>
    <ul class="item-list" v-if="props.filteredDateItems.length > 0">
      <li v-for="item in props.filteredDateItems" :key="item.id">
        ［{{ item.type === 'memo' ? 'メモ' : '予定' }}］
        <RouterLink :to="`/detail/${item.id}`">{{ item.title }}</RouterLink>
      </li>
    </ul>
    <p v-else>予定はありません</p>
  </div> 
</template>