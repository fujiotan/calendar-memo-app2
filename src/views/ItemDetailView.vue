<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useRouter } from 'vue-router'

import { formatedDate } from '../utils/date';
import { useItemsStore } from '../stores/stores.item';
import { useCalendarStore } from '../stores/stores.calendar';

import ItemDetail from '../components/ItemDetail.vue';

const route = useRoute()
const router = useRouter()
const itemStore = useItemsStore()
const calendarStore = useCalendarStore()

const itemId = computed(() => Number(route.params.id))

const handleEdit = (itemId: number) => {
  router.push(`/edit/${itemId}`)
}

</script>

<template>
  <div class="side-panel">
    <ItemDetail
      :filtered-date="formatedDate(calendarStore.selectedDate)"
      :filtered-item="itemStore.filteredItem(itemId)"
      :item-id="itemId"
      @edit="handleEdit"
      @delete="itemStore.deleteItem"
    />
  </div>  
</template>