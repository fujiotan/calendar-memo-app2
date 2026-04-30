export interface DateItem {
  id: number
  date: number
  dateKey: string
  isToday: boolean
  isMonth: boolean
}

export type ItemType = 'todo' | 'memo'
export type SendType = 'send' | 'update'
export type FilterType = 'todo' | 'memo' | 'all'
export type SortType = 'asc' | 'desc'

// メモ機能
export interface Memo {
  id: number
  type: ItemType
  date: string // 2000-01-01
  title: string
  content: string
  done: boolean
  createdAt: string
  updatedAt: string
}

// メモ機能新規型2
export type AddItemPayLoad = {
  type: ItemType
  title: string
  content: string
}

// メモ機能更新型
export interface editMemo {
  id: number
  type: ItemType
  title: string
  content: string
}