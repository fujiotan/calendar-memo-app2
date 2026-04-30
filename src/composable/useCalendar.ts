import { computed, ref } from 'vue'
import { useCalendarStore } from '../stores/stores.calendar'
import { sameDate, sameMonth, formatedDate } from '../utils/date'
import { storeToRefs } from 'pinia'
import type { DateItem } from '../types/types.calendar'


export const useCalendar = () => {
  const store = useCalendarStore()
  const { selectedDate } = storeToRefs(store)

  // リアクティブ
  const displayDate = ref<Date>(new Date())

  // 月選ぶ→startDateで月の1日を変える→firstDateが変わる・createDateCellが変わる
  // 月選ぶ→startDateで月の1日を変える→selectedMonthが変わる
  // electedDateの月初めの日
  const firstDate = computed(() => {
    const first = new Date(displayDate.value)
    return new Date(first.getFullYear(), first.getMonth(), 1)
  })
  // electedDateのカレンダーの始点日
  const startDate = (): Date => {
    const start = new Date(firstDate.value) // 別インスタンス作成
    const firstDay = start.getDay()
    start.setDate(start.getDate() - firstDay)
    return start
  }

  const selectedMonth = computed(() => {
    return displayDate.value.getMonth() + 1
  })

  // 前月
  const prevMonth = () => {
    const target = new Date(displayDate.value)
    target.setMonth(target.getMonth() - 1)
    displayDate.value = target
    selectedDate.value = null
  }
  // 翌月
  const nextMonth = () => {
    const target = new Date(displayDate.value)
    target.setMonth(target.getMonth() + 1)
    displayDate.value = target
    selectedDate.value = null
  }

  // カレンダーのマス目作成
  const createDateCell = computed<DateItem[]>(() => {
    // 日ごとのデータの作成
    const result: DateItem[] = []
    for(var i = 0; i < 42; i++){
      // date
      const pinedDate = startDate().setDate(startDate().getDate() + i)
      const cellDate = new Date(pinedDate).getDate()
      const dateKey = formatedDate(new Date(pinedDate))
      const isToday = sameDate(dateKey, formatedDate(new Date()))
      const isMonth = sameMonth(dateKey, formatedDate(displayDate.value))
      result.push({
        id: pinedDate, //Unixミリ秒
        date: cellDate, // 1
        dateKey: dateKey, // 2000-01-01
        isToday: isToday, // boolean
        isMonth: isMonth //boolean
      })
      // 日ごとのデータの登録
    }
    return result
  })

  return {
    prevMonth,
    nextMonth,
    displayDate,
    selectedMonth,
    createDateCell
  }
}





