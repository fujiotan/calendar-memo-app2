// 同日判定
export const sameDate = (aDate: string, bDate: string): boolean => {
  return aDate === bDate;
}
// 同月判定
export const sameMonth = (aDate: string, bDate: string): boolean => {
  return aDate.slice(0, 7) === bDate.slice(0, 7)
}

// 2000-01-01
export const formatedDate = (date: Date | null): string => {
  if(!date) return ''
  return `${String(date.getFullYear())}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}