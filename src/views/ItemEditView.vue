<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useRouter } from 'vue-router'

import { formatedDate } from '../utils/date';
import { useCalendarStore } from '../stores/stores.calendar';
import { useItemsStore } from '../stores/stores.item';

import type { editMemo } from '../types/types.calendar';

import ItemEdit from '../components/ItemEdit.vue';


const route = useRoute()
const router = useRouter()
const calendarStore = useCalendarStore()
const itemStore = useItemsStore()


const itemId = computed(() => Number(route.params.id))


const item = itemStore.filteredItem(itemId.value)

const handleEdit = (payload: editMemo) => {

  itemStore.editItem ({
    id: payload.id,
    type: payload.type,
    title: payload.title,
    content: payload.content,
  })
  router.push(`/detail/${payload.id}`)
}
</script>


<template>
  <ItemEdit v-if="item"
    :item="item"
    :formated-date="formatedDate(calendarStore.selectedDate)"
    @submit="handleEdit"
  />
</template>