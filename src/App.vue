<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { ItemType, SendType, FilterType, SortType, Memo } from './types/calendar'
import CalendarHead from './components/CalendarHead.vue'
import Calendar from './components/Calendar.vue'
import ItemDate from './components/ItemDate.vue'
import ItemAll from './components/ItemAll.vue'
import Form from './components/Form.vue'
import { sameDate, sameMonth, formatedDate } from './utils/date'

// カレンダー用変数
const now = new Date() 
const daySet = ['日', '月', '火', '水', '木', '金', '土']

// リアクティブ
const displayDate = ref<Date>(now)
const today = ref<Date>(now) 
const selectedDate = ref<Date | null>(now) 

const selectedMonth = computed(() => {
  return displayDate.value.getMonth() + 1
})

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

// 月選ぶ→startDateで月の1日を変える→firstDateが変わる・createDateCellが変わる
// 月選ぶ→startDateで月の1日を変える→selectedMonthが変わる


// 日付選択
const selectDate = (dateKey: string) => {
  selectedDate.value = new Date(dateKey)
}
// 前月
const prevMonth = () => {
  const target = new Date(displayDate.value)
  target.setMonth(target.getMonth() - 1)
  displayDate.value = target
  selectedDate.value = null
}
// 翌月
const nextMonth = () => {
  console.log('next')
  const target = new Date(displayDate.value)
  const prev   = target.setMonth(target.getMonth() + 1)
  selectedDate.value = new Date(prev)
}

// カレンダーのマス目作成
const createDateCell = computed(() => {
  // 日ごとのデータの作成
  const result = []
  for(var i = 0; i < 42; i++){
    // date
    const pinedDate = startDate().setDate(startDate().getDate() + i)
    const cellDate = new Date(pinedDate).getDate()
    const dateKey = formatedDate(new Date(pinedDate))
    const isToday = sameDate(dateKey, formatedDate(new Date()))
    const isMonth = sameMonth(dateKey, formatedDate(displayDate.value))
    //console.log(pinedDate)
    //console.log(cellDate)
    //console.log(dateKey)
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


const STORAGE_KEY = 'strage'

const localStrageItems = () => {
  const saved = localStorage.getItem(STORAGE_KEY)
  if(!saved) return []
  try{
    const parsed: unknown = JSON.parse(saved)
    if(!Array.isArray(parsed)) return []
    return parsed.filter((item): item is Memo => {
      return (
        typeof item === 'object' &&
        item !== null &&
        'id' in item &&
        'type' in item &&
        'date' in item &&
        'title' in item &&
        'content' in item &&
        'done' in item &&
        'createdAt' in item &&
        'updatedAt' in item &&
        typeof item.id === 'number' &&
        typeof item.type === 'string' &&
        typeof item.date === 'string' &&
        typeof item.title === 'string' &&
        typeof item.content === 'string' &&
        typeof item.done === 'boolean' &&
        typeof item.createdAt === 'string' &&
        typeof item.updatedAt === 'string'
      )
    })
  }catch{
    return []
  }
}

const itemType = ref<ItemType>('todo')
const title = ref<string>('')
const content = ref<string>('')
const memos = ref<Memo[]>(localStrageItems())
const label = ref<SendType>('send')
const editType  = ref<number | null>(null) // number:編集No | null:新規記事
const filterType = ref<FilterType>('all')
const sortType = ref<SortType>('asc')

watch(
  memos,
  (newMemos) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newMemos))
  },{deep: true}
)

// 投稿
const onSubmit = () => {
  if(!selectedDate.value) return
  if(!title.value.trim()) return ''
  if(!content.value.trim()) return ''
  if(editType.value === null){
    const newMemo: Memo = {
      id: Date.now(),
      type: itemType.value,
      date: formatedDate(selectedDate.value), // 2000-01-01
      title: title.value,
      content: content.value,
      done: false,
      createdAt: new Date().toLocaleDateString('sv-SE'),
      updatedAt: new Date().toLocaleDateString('sv-SE')
    }
    memos.value.unshift(newMemo)
  }else{
    const target = memos.value.find(item => item.id === editType.value)
    if(!target) return
    target.type = itemType.value
    target.title = title.value
    target.content = content.value
    target.updatedAt = new Date().toLocaleDateString('sv-SE')
  }
  itemType.value = 'todo'
  title.value = ''
  content.value = ''
  editType.value = null
}
// 削除
const onDelete = (itemId: number) => {
  memos.value = memos.value.filter(item => {
    return item.id !== itemId
  })
}
// 編集時フォーム内容形成
const onEdit = (payload: {id: number, title: string, content: string}) => {
  const target = memos.value.find(item => item.id === payload.id)
  if(!target) return
  itemType.value = target.type
  title.value = target.title
  content.value = target.content
  editType.value = payload.id
  label.value = 'update'
}

// 日付アイテムリスト作成
const filteredDateItems = computed(() => {
  return memos.value.filter((item) => {
    return item.date === formatedDate(selectedDate.value)
  }
)})

// アイテムソート（日付順）を変更
const sortDateOrder = () => {
  sortType.value = sortType.value === 'asc' ?  'desc' : 'asc'
}

// アイテムフィルタータイプを変更
const sortTodoSelect = (type: string) => {
  if(type === 'todo'){
    filterType.value = 'todo'
  }else if(type === 'memo'){
    filterType.value = 'memo'
  }else{
    filterType.value = 'all'
  }
}

// ソートアイテムリスト作成
const filterdSortItems = computed ((): Memo[] => {
  let crone: Memo[] = []
  if(filterType.value === 'todo'){
    crone = memos.value.filter(item => {
      return item.type === 'todo'
    })
  }else if(filterType.value === 'memo'){
    crone = memos.value.filter(item => {
      return item.type === 'memo'
    })
  }else{
    crone = [...memos.value]
  }
  crone = crone.sort((a, b) => {
    const timeA = new Date(a.date).getTime()
    const timeB = new Date(b.date).getTime()
    return sortType.value === 'asc' ? timeA - timeB : timeB - timeA
  })
  return crone
})
</script>

<template>
  <div class="app">
    <div class="calendar-panel">
      <CalendarHead
        :selected-month="selectedMonth"
        :day-set="daySet"
        @prev-month="prevMonth"
        @next-month="nextMonth"
      />
      <Calendar
        :create-date-cell="createDateCell"
        :today="today"
        :display-date="displayDate"    
        :selected-date="selectedDate"
        :select-date="selectDate"
      />
    </div>

    <div class="side-panel">
      <Form
        :formated-date="formatedDate(selectedDate)"
        :label="label"
        :item-type="itemType"
        :title="title"
        :content="content"
        @update:item-type="itemType = $event"
        @update:title="title = $event"
        @update:content="content = $event"
        @submit="onSubmit"
      />
      <ItemDate
        :filtered-date="formatedDate(selectedDate)"
        :filtered-date-items="filteredDateItems"
        @delete="onDelete"
        @edit="onEdit"
      />
    </div>
  </div>

  <div class="app-bottom">
    <ItemAll
      :filterd-sort-items="filterdSortItems"
      :sort-type="sortType"
      @edit="onEdit"
      @delete="onDelete"
      @sort-date-order="sortDateOrder"
      @sort-todo-select="sortTodoSelect"
    />
  </div>

</template>

<style>
* {
  box-sizing: border-box;
}

.app, .app-bottom {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  padding: 24px;
}
.app-bottom {
  grid-template-columns: 1fr;
}

@media (max-width: 768px){
  .app {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}

h1 {margin:0 5px;font-size:24px;white-space: nowrap;}

.calendar-panel,
.side-panel,
.list-panel {
  border: 1px solid #ddd;
  border-radius: 12px;
  padding: 16px;
}

.calendar-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.calendar-month{
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 5px;
}

.week-row,
.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 8px;
}

.week-row {
  margin-bottom: 8px;
}

.week-cell {
  text-align: center;
  font-weight: bold;
}

.day-cell {
  min-height: 72px;
  padding: 8px;
  border: 2px solid #fff;
  border-radius: 2px;
  background: white;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  cursor: pointer;
}

.day-cell.muted {
  opacity: 0.4;
  cursor: unset;
}

.day-cell.selected {
  border: 2px solid #aaa;
  font-weight: bold;
}

.day-cell.today {
  border: 2px solid #f86a6a;
  font-weight: bold;
  color: #111;
}

.day-cell.selected {
  color: #f90;
}
.day-cell.same-month{
  color: #666;
}


.day-cell.day {
  min-height: auto;
  padding: 8px;
  border: 0px;
  border-radius: 2px;
  background: white;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.week-cell:first-child > .day {
  color: #d00;
}

.week-cell:last-child > .day {
  color: #0000dd;
}


.item-title-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
}

.item-form {
  display: grid;
  gap: 12px;
  margin-bottom: 24px;
}

.item-form input,
.item-form textarea,
.item-form select,
.item-form button {
  width: 100%;
  padding: 8px;
  font: inherit;
}

button, .button {
  cursor: pointer;
}

.button-link {
  background: none;
  border: none;
  padding: 0;
  margin: 0;
  color: #fff;
  text-decoration: underline;
  cursor: pointer;
  font: inherit;
}

.item-list {
  width: 96%;
  display: grid;
  gap: 15px;
  padding: 0;
  margin: 0 auto;
  text-align: left;
  list-style: none;
  opacity: 100;
}

.item-list button {
  margin: 5px;
  display: inline-block;
}

.fade-enter-active,
.fade-leave-active{
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.item-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 12px;
}

.item-top {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

.item-header{
  margin:10px auto 20px;
}

.item-title-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
}

.completed {
  text-decoration: line-through;
  opacity: 0.6;
}

.badge {
  font-size: 12px;
  padding: 2px 6px;
  border: 1px solid #ccc;
  border-radius: 999px;
}





</style>