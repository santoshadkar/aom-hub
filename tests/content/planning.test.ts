import { describe, expect, it } from 'vitest'
import { isScores, topGaps } from '@/lib/assessment'
import { COMPONENTS, loadMaturity, loadRoadmap } from '@/lib/content'
import { EMPTY_PLAN, isPlan, parseDate, schedule } from '@/lib/roadmap'
import { parseSaveFile, toSaveFile } from '@/lib/saveFile'

const { maturity } = (await loadMaturity('service'))!
const { roadmap } = (await loadRoadmap('gcc'))!
const all = (level: number) => Object.fromEntries(COMPONENTS.map((c) => [c.id, level]))

describe('gaps', () => {
  it('puts the lowest level first, then follows the recommended order', () => {
    const gaps = topGaps(maturity, { ...all(3), 'ai-enablement': 1 })
    expect(gaps.map((g) => g.componentId)).toEqual(['ai-enablement', ...maturity.priority.slice(0, 2)])
    expect(gaps[0]).toMatchObject({ now: maturity.items.at(-1)!.levels[0], next: maturity.items.at(-1)!.levels[1], action: maturity.items.at(-1)!.early })
    expect(gaps[1]!.action).toBe(maturity.items.find((i) => i.componentId === gaps[1]!.componentId)!.later)
  })
  it('ignores missing scores and never calls level 5 a gap', () => {
    expect(topGaps(maturity, {})).toEqual([])
    expect(topGaps(maturity, all(5))).toEqual([])
    expect(topGaps(maturity, { metrics: 4 })).toHaveLength(1)
  })
  it('rejects bad scores', () => {
    for (const bad of [null, [], 3, { a: 0 }, { a: 6 }, { a: 2.5 }, { a: '3' }]) expect(isScores(bad)).toBe(false)
  })
})

describe('schedule', () => {
  it('lines phases up without gaps', () => {
    const slots = schedule(roadmap, EMPTY_PLAN)
    expect(slots[0]!.firstWeek).toBe(1)
    for (let i = 1; i < slots.length; i++) expect(slots[i]!.firstWeek).toBe(slots[i - 1]!.lastWeek + 1)
    expect(slots.at(-1)!.lastWeek).toBe(roadmap.phases.reduce((n, p) => n + p.weeks, 0))
    expect(slots[0]!.from).toBeUndefined()
  })
  it('uses changed durations and real dates, across a clock change', () => {
    const [first, second] = schedule(roadmap, { start: '2027-03-22', weeks: { discover: 2 } })
    expect(first!.to!.toISOString().slice(0, 10)).toBe('2027-04-04')
    expect(second!.from!.toISOString().slice(0, 10)).toBe('2027-04-05')
  })
  it('rejects bad plans and dates that do not exist', () => {
    expect(parseDate('2027-02-30')).toBeUndefined()
    expect(isPlan({ start: '2027-01-04', weeks: { pilot: 3 }, focus: ['metrics'] })).toBe(true)
    for (const bad of [null, {}, { start: 'soon', weeks: {} }, { start: '', weeks: { pilot: 0 } }, { start: '', weeks: { pilot: 105 } }, { start: '', weeks: {}, focus: ['a', 'b', 'c', 'd'] }])
      expect(isPlan(bad)).toBe(false)
  })
})

describe('save files', () => {
  const good = toSaveFile('assessment', 'service', { metrics: 2 })
  it('reads its own export', () => {
    expect(parseSaveFile(good, 'assessment', 'service', isScores)).toEqual({ ok: true, data: { metrics: 2 } })
  })
  it('refuses anything else with a clear reason', () => {
    const reason = (text: string, kind: 'assessment' | 'roadmap' = 'assessment', org: 'service' | 'gcc' = 'service') => {
      const r = parseSaveFile(text, kind, org, isScores)
      return r.ok ? 'accepted' : r.error
    }
    expect(reason('not json')).toMatch(/could not be read/)
    expect(reason('null')).toMatch(/not exported/)
    expect(reason('{"a":1}')).toMatch(/not exported/)
    expect(reason(good.replace('"version": 1', '"version": 9'))).toMatch(/different version/)
    expect(reason(good, 'roadmap')).toMatch(/does not contain a roadmap/)
    expect(reason(good, 'assessment', 'gcc')).toMatch(/another organisation type/)
    expect(reason(good.replace('"metrics": 2', '"metrics": 9'))).toMatch(/damaged/)
  })
})
