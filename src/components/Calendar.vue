<script setup lang="ts">
import { ref } from 'vue'
import type { DateItem } from '../types/types.calendar.ts'
import { sameDate, sameMonth, formatedDate } from '../utils/date.ts'
import { useCalendarStore } from '../stores/stores.calendar.ts'
import { storeToRefs } from 'pinia'
import { useCalendar } from '../composable/useCalendar.ts'

const store = useCalendarStore()
const { selectDate } = store
const { today, selectedDate } = storeToRefs(store)

const displayDate = ref<Date>(new Date())

const props = defineProps<{
  createDateCell: DateItem[]
}>()

const emit = defineEmits<{
  (e: 'selectDate', dateKey: string): void
}>()

</script>

<template>
  <div class="week-row">
    <div class="week-cell" v-for="date in props.createDateCell" :key="date.id">
      <div class="day-cell"
        :class="{
          today: sameDate(date.dateKey, formatedDate(today)),
          selected: selectedDate !== null && sameDate(date.dateKey, formatedDate(selectedDate)),
        }"
        @click="selectDate(date.dateKey)"
      >
        {{ date.date }}
      </div>
    </div>
  </div>
</template>