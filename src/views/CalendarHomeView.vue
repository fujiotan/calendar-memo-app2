<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useCalendar } from '../composable/useCalendar';

import { useItemsStore } from '../stores/stores.item'
import { useCalendarStore } from '../stores/stores.calendar';

import CalendarHead from '../components/CalendarHead.vue'
import Calendar from '../components/Calendar.vue'
import ItemDate from '../components/ItemDate.vue'

const {
  selectedMonth,
  prevMonth,
  nextMonth,
  createDateCell
} = useCalendar()

const calendarStore = useCalendarStore()
const itemStore = useItemsStore()

const onEdit = () => {}

const handleDetail = () => {}

</script>

<template>
  <div class="app">
    <div class="calendar-panel">
      <CalendarHead
        :selected-month="selectedMonth"
        @prevMonth="prevMonth"
        @nextMonth="nextMonth"
      />
      <Calendar
        :create-date-cell="createDateCell"
        @selectDate="calendarStore.selectDate"
      />
    </div>
  </div>
  <div class="app-bottom">
    <ItemDate
      :selected-date="calendarStore.selectedDate"
      :filtered-date-items="itemStore.filteredDateItems"
      @detail="handleDetail"
      @edit="onEdit"
    />
  </div>
</template>