import { differenceInCalendarDays, format, parseISO } from 'date-fns'

export function daysUntil(dateIso?: string) {
  if (!dateIso) return Infinity
  const today = new Date()
  const dt = parseISO(dateIso)
  return differenceInCalendarDays(dt, today)
}

export function formatDate(dateIso?: string) {
  if (!dateIso) return '—'
  return format(parseISO(dateIso), 'yyyy-MM-dd')
}
