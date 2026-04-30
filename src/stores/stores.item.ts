import { ref, computed, watch } from 'vue'
import { defineStore, storeToRefs } from 'pinia'
import { formatedDate } from '../utils/date'
import { useCalendarStore } from './stores.calendar'
import type { Memo, AddItemPayLoad , editMemo, ItemType, SendType, FilterType, SortType } from '../types/types.calendar'

// ストレージ読み込み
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

//console.log(localStrageItems())

export const useItemsStore = defineStore('items', () => {

  const calendarStore = useCalendarStore()
  const { selectedDate } = storeToRefs(calendarStore)

  //console.log(selectedDate.value)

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
  const addItem = (payload: AddItemPayLoad ) => {
    if(!selectedDate.value) return []
    if(!payload.title.trim()) return ''
    if(!payload.content.trim()) return ''
    if(payload.type !== null){
      const newMemo: Memo = {
        id: Date.now(),
        type: payload.type,
        date: formatedDate(selectedDate.value), //2000-00-00
        title: payload.title,
        content: payload.content,
        done: false,
        createdAt: new Date().toLocaleDateString('sv-SE'),
        updatedAt: new Date().toLocaleDateString('sv-SE')
      }
      memos.value.unshift(newMemo)
    }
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

  // 編集書き込み
  const editItem = (payload: editMemo): void => {
    const target = memos.value.find(item => item.id === payload.id)
    if(!target) return
    target.type = payload.type
    target.title = payload.title
    target.content = payload.content
    target.updatedAt = new Date().toLocaleDateString('sv-SE')
  }

  // 削除
  const deleteItem = (itemId: number) => {
    memos.value = memos.value.filter(item => {
      return item.id !== itemId
    })
  }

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

  // 日付アイテムリスト作成
  const filteredDateItems = computed<Memo[]>((): Memo[] => {
    if(!selectedDate.value) return[]
    const result =  memos.value.filter((item) => {
      //console.log(item.date)
      //console.log(formatedDate(selectedDate.value))
      return item.date.trim() === formatedDate(selectedDate.value).trim()
    })
    //console.log(filteredDateItems.value)
    return result
  })

  // 個別アイテム抽出
  const filteredItem = (id: number): Memo | undefined => {
    if(!id) return
    return memos.value.find(item => {
      return item.id === id
    }) 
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
      crone = [...memos.value]
    }
    crone = crone.sort((a, b) => {
      const timeA = new Date(a.date).getTime()
      const timeB = new Date(b.date).getTime()
      return sortType.value === 'asc' ? timeA - timeB : timeB - timeA
    })
    return crone
  })

  return {
    itemType,
    title,
    content,
    memos,
    label,
    editType,
    filterType,
    sortType,
    filteredDateItems,
    filterdSortItems,
    onEdit,
    addItem,
    editItem,
    deleteItem,
    filteredItem,
    sortDateOrder,
    sortTodoSelect,
  }

}) 