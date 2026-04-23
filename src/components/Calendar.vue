<script setup lang="ts">
import type { DateItem } from '../types/calendar'
import { sameDate, sameMonth, formatedDate } from '../utils/date';

const props = defineProps<{
  createDateCell: DateItem[]
  today: Date
  displayDate: Date
  selectedDate: Date | null
  selectDate: (dateKey: string)=> void
}>()

const emit = defineEmits<{
}>()

</script>

<template>
  <div class="week-row">
    <div class="week-cell" v-for="date in props.createDateCell" :key="date.id">
      <div class="day-cell"
        :class="{
          today: sameDate(date.dateKey, formatedDate(today)),
          selected: selectedDate !== null && sameDate(date.dateKey, formatedDate(selectedDate)),
          muted: !sameMonth(date.dateKey, formatedDate(displayDate))
        }"
        @click="selectDate(date.dateKey)"
      >
        {{ date.date }}
      </div>
    </div>
  </div>
</template>