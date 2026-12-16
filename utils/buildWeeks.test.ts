import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { buildWeek, findColumnId, OVERDUE_ID, resolveColumnId, toDateId } from './buildWeeks'

describe('buildWeek', () => {
    beforeEach(() => {
        vi.useFakeTimers()
        vi.setSystemTime(new Date('2026-12-13T12:00:00Z'))// Set a fixed date for testing
    })
    afterEach(() => {
        vi.useRealTimers()
    })
    it('should build a week starting from today', () => {
        const week = buildWeek()
        expect(week.length).toBe(7)
        //   expect(week).toHaveLength(7)
        expect(week[0]).toMatchObject({ label: 'Today', date: '13 December' })
        expect(week[1]).toMatchObject({ label: 'Monday', date: '14 December' })
    })
    it('marks Friday and Saturday as the weekend', () => {
        const week = buildWeek()

        const weekendDays = week.filter(day => day.isWeekend).map(day => day.label)
        expect(weekendDays).toEqual(['Friday', 'Saturday'])
    })
})

describe('tasks stay on their day', () => {
    beforeEach(() => {
        vi.useFakeTimers()
    })
    afterEach(() => {
        vi.useRealTimers()
    })
    it('keeps a Wednesday task on Wednesday when the next day starts', () => {
        vi.setSystemTime(new Date(2026, 11, 15, 12)) // Tuesday
        const savedId = buildWeek().find(day => day.label === 'Wednesday')?.id

        vi.setSystemTime(new Date(2026, 11, 16, 12)) // Wednesday
        const column = buildWeek().find(day => day.id === savedId)
        expect(column).toMatchObject({ label: 'Today', date: '16 December' })
    })
    it('uses the local date just after midnight and just before it', () => {
        expect(toDateId(new Date(2026, 11, 16, 0, 5))).toBe('2026-12-16')
        expect(toDateId(new Date(2026, 11, 16, 23, 55))).toBe('2026-12-16')
    })
    it('turns an old day-N id into the date it meant when it was added', () => {
        const createdAt = new Date(2026, 11, 30, 12).toISOString()
        expect(resolveColumnId('day-0', createdAt)).toBe('2026-12-30')
        expect(resolveColumnId('day-3', createdAt)).toBe('2027-01-02')
    })
    it('leaves real dates alone', () => {
        expect(resolveColumnId('2026-12-16', new Date(2026, 11, 1).toISOString())).toBe('2026-12-16')
    })
})

describe('findColumnId', () => {
    const today = '2027-01-01'
    it('puts unfinished past tasks in Overdue, across a new year too', () => {
        expect(findColumnId('2026-12-31', false, today)).toBe(OVERDUE_ID)
    })
    it('does not show finished past tasks', () => {
        expect(findColumnId('2026-12-31', true, today)).toBeNull()
    })
    it('keeps today and later tasks on their own day, finished or not', () => {
        expect(findColumnId(today, false, today)).toBe(today)
        expect(findColumnId('2027-01-02', true, today)).toBe('2027-01-02')
    })
})
