"use client"
import type { ColumnData } from "../app/types";

// A column's id is its real date in the user's timezone, e.g. "2026-12-16".
// Not toISOString(): that is UTC, which can be a different day than the user's.
export function toDateId(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${month}-${day}`
}

// Older tasks were saved as "day-0".."day-6", counted from the day they were added.
// Turn those into the real date; ids that are already dates are returned as they are.
export function resolveColumnId(columnId: string, createdAt: string | null): string {
  const match = /^day-(\d)$/.exec(columnId)
  if (!match || !createdAt) return columnId

  const date = new Date(createdAt)
  date.setDate(date.getDate() + Number(match[1]))
  return toDateId(date)
}

export const OVERDUE_ID = 'overdue'

export function buildOverdueColumn(): ColumnData {
  return { id: OVERDUE_ID, label: 'Overdue', date: 'Past days', isWeekend: false, tasks: [] }
}

// Which column a saved task is shown in. Unfinished tasks from before today are overdue;
// finished ones are not shown (null). Date ids sort as text, so "<" means "earlier".
export function findColumnId(dateId: string, done: boolean, todayId: string): string | null {
  if (dateId >= todayId) return dateId
  return done ? null : OVERDUE_ID
}

export function buildWeek() {
  const weeks:ColumnData[] = []
  const today = new Date()

  for (let i = 0; i < 7; i++) {
    const d = new Date(today)
    d.setDate(today.getDate() + i)
    const isWeekend = d.getDay() === 5 || d.getDay() === 6;

    const label = i === 0
      ? 'Today'
      : d.toLocaleDateString('en-GB', { weekday: 'long' })

    weeks.push({
      id: toDateId(d),
      label,
      date: d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' }),
      isWeekend,
      tasks: [],
    })
  }
  console.log("weeks", weeks);

  return weeks
}


