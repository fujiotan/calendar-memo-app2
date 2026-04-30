<script setup lang="ts">
import { storeToRefs  } from 'pinia';
import { useItemsStore } from '../stores/stores.item'
import { useCalendarStore } from '../stores/stores.calendar'
import { formatedDate } from '../utils/date';

import ItemCreate from '../components/ItemCreate.vue'
import type { ItemType } from '../types/types.calendar';

const itemsStore = useItemsStore()
const calendarStore = useCalendarStore()

const { selectedDate } = storeToRefs(calendarStore)

const {
  itemType,
  title,
  content,
} = storeToRefs(itemsStore)

const onSubmit = (payload: { type: ItemType; title: string; content: string; } ) =>{
  itemsStore.addItem({
    type: payload.type,
    title: payload.title,
    content: payload.content,
  })
} 
</script>

<template>
  <ItemCreate
    :formated-date="formatedDate(selectedDate)"
    :item-type="itemType"
    :title="title"
    :content="content"
    @submit="onSubmit"
  />
</template>