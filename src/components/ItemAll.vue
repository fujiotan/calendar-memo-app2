<script setup lang="ts">
import type { Memo } from '../types/calendar'
import type { SortType, FilterType } from '../types/calendar'

defineProps<{
  filterdSortItems: Memo[]
  sortType: SortType
}>()

const emit = defineEmits<{
  (e: 'delete', value: number): void
  (e: 'edit', payload: { id: number; title: string; content: string;}): void
  (e: 'sort-date-order'): void
  (e: 'sort-todo-select', value: FilterType): void
}>()

</script>

<template>
  <div class="list-panel">
    <h2>予定一覧</h2>
    <hr>
    <div class="item-header">
      <button class="button-link" @click="emit('sort-date-order')">日付でソート</button>｜
      <button class="button-link" @click="emit('sort-todo-select', 'todo')">予定を表示</button>｜
      <button class="button-link" @click="emit('sort-todo-select', 'memo')">メモを表示</button>｜
      <button class="button-link" @click="emit('sort-todo-select', 'all')">全て表示</button>
    </div>

    <ul class="item-list" v-if="filterdSortItems.length > 0">
      <li v-for="item in filterdSortItems" :key="item.id">
        {{ item.date }}
        ［{{ item.type === 'memo' ? 'メモ' : '予定' }}］
        {{ item.title }}
        <button @click="emit('delete', item.id)">削除</button>
        <button @click="emit('edit', { id: item.id, title: item.title, content: item.content})">編集</button>
      </li>
    </ul>
    <p v-else>データがありません</p>
  </div>
</template>