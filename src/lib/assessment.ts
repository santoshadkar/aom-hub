import type { Maturity } from '@/schema'

/** Component id to level, 1 to 5. Components without a score are missing. */
export type Scores = Record<string, number>

export const isScores = (v: unknown): v is Scores =>
  typeof v === 'object' && v !== null && !Array.isArray(v) &&
  Object.values(v).every((n) => Number.isInteger(n) && (n as number) >= 1 && (n as number) <= 5)

export type Gap = { componentId: string; level: number; now: string; next: string; action: string }

/** The lowest scores first. Equal scores follow the priority in the content file. Level 5 is never a gap. */
export function topGaps(maturity: Maturity, scores: Scores, count = 3): Gap[] {
  const rank = (id: string) => maturity.priority.indexOf(id)
  return maturity.items
    .flatMap((item) => {
      const level = scores[item.componentId]
      if (level === undefined || level >= 5) return []
      return [{
        componentId: item.componentId,
        level,
        now: item.levels[level - 1]!,
        next: item.levels[level]!,
        action: level <= 2 ? item.early : item.later,
      }]
    })
    .sort((a, b) => a.level - b.level || rank(a.componentId) - rank(b.componentId))
    .slice(0, count)
}
