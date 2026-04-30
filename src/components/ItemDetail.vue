<script setup lang="ts">
import type { Memo } from '../types/types.calendar'

const props = defineProps<{
  filteredDate: string
  filteredItem: Memo | undefined
  itemId: number
}>()

const emit = defineEmits<{
  (e: 'edit', itemId: number): void
  (e: 'delete', itemId: number): void
}>()
</script>

<template>
  <template v-if="props.filteredItem">
    <h2>{{ props.filteredItem.title }}</h2>
    <div>
      <p>{{ filteredDate }}</p>
    </div>
    <div class="content">{{ props.filteredItem.content}}</div>
    <div>
      <button @click="emit('edit', props.itemId)">編集</button>
      <button @click="emit('delete', props.itemId)">削除</button>
    </div>
  </template>
  <p v-else>投稿がありません</p>
</template>

<style scorp>
p {margin-bottom: 10px;}
.content {margin-bottom: 20px;}
button {margin: 5px;}
</style>