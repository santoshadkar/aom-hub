import type { PhaseId, Roadmap } from '@/schema'

export const MAX_WEEKS = 104
export const MAX_FOCUS = 3

export type Plan = {
  /** ISO date, or empty when the start is not known. */
  start: string
  /** Only the durations that the reader changed. */
  weeks: Partial<Record<PhaseId, number>>
  /** Component ids. Missing until the reader chooses, so that assessment gaps can be suggested. */
  focus?: string[]
}
export const EMPTY_PLAN: Plan = { start: '', weeks: {} }

export const isWeeks = (n: unknown): n is number => Number.isInteger(n) && (n as number) >= 1 && (n as number) <= MAX_WEEKS

export function parseDate(iso: string): Date | undefined {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return undefined
  const d = new Date(`${iso}T00:00:00Z`)
  // Rejects dates that do not exist, such as 30 February.
  return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(iso) ? d : undefined
}

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)

export const isPlan = (v: unknown): v is Plan =>
  isRecord(v) &&
  typeof v.start === 'string' && (v.start === '' || parseDate(v.start) !== undefined) &&
  isRecord(v.weeks) && Object.values(v.weeks).every(isWeeks) &&
  (v.focus === undefined ||
    (Array.isArray(v.focus) && v.focus.length <= MAX_FOCUS && v.focus.every((f) => typeof f === 'string')))

export type Slot = { id: PhaseId; weeks: number; firstWeek: number; lastWeek: number; from?: Date; to?: Date }

export const weeksText = (n: number) => `${n} ${n === 1 ? 'week' : 'weeks'}`
export const dateText = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
export const slotText = (s: Slot) =>
  s.from && s.to ? `${dateText(s.from)} to ${dateText(s.to)}` : s.weeks === 1 ? `Week ${s.firstWeek}` : `Weeks ${s.firstWeek} to ${s.lastWeek}`

/** Phases follow each other without a gap. Dates appear only when a start date is set. */
export function schedule(roadmap: Roadmap, plan: Plan): Slot[] {
  const start = parseDate(plan.start)
  const day = (n: number) => (start ? new Date(start.getTime() + n * 86_400_000) : undefined)
  let done = 0
  return roadmap.phases.map((p) => {
    const weeks = plan.weeks[p.id] ?? p.weeks
    const slot: Slot = { id: p.id, weeks, firstWeek: done + 1, lastWeek: done + weeks, from: day(done * 7), to: day((done + weeks) * 7 - 1) }
    done += weeks
    return slot
  })
}
