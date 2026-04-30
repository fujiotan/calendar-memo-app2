<script setup lang="ts">
import { daySet } from '../constans/constants.calendar'

const props = defineProps<{
  selectedMonth: number
}>()

const emit = defineEmits<{
  (e: 'prevMonth'): void
  (e: 'nextMonth'): void
}>()
</script>

<template>
  <h1 class="calendar-header">{{ selectedMonth }}月のカレンダー</h1>
  <div class="calendar-month">
    <div><button @click="emit('prevMonth')"><< 前月</button></div>
    <div><button @click="emit('nextMonth')">翌月>></button></div>
  </div>
  <div class="week-row">
    <div class="week-cell" v-for="day in daySet" :key="day">
      <div class="day-cell day">
        {{ day }}
      </div>
    </div>
  </div>

</template>