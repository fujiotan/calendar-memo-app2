import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useCalendarStore = defineStore('calendar', () => {

  // カレンダー用変数
  const now = new Date() 

  // リアクティブ
  const today = ref<Date>(now) 
  const selectedDate = ref<Date | null>(now)
  //console.log(selectedDate.value)

  // 日付選択
  const selectDate = (dateKey: string) => {
    //console.log(dateKey)
    //console.log(new Date(dateKey))
    selectedDate.value = new Date(dateKey)
    //console.log('selectedDate after:', selectedDate.value)
  }
  return {
    today,
    selectedDate,
    selectDate,
  }
})