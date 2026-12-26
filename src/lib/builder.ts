import type { ComponentContent, OrgId } from '@/schema'

/** Choices that are not the name of a design option. */
export const RECOMMENDED = 'recommended'
export const OWN = 'own'

export type Answer = {
  /** RECOMMENDED, OWN or the name of a design option. */
  choice?: string
  position?: string
  owner?: string
  next?: string
  /** Answers by question text, so that a changed order of questions does no harm. */
  notes?: Record<string, string>
}
export type Details = { name: string; scope: string; author: string }
export type Build = { details: Details; answers: Record<string, Answer> }
export const EMPTY_BUILD: Build = { details: { name: '', scope: '', author: '' }, answers: {} }

const MAX_TEXT = 10_000
const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)
const isText = (v: unknown) => typeof v === 'string' && v.length <= MAX_TEXT
const isTextOrMissing = (v: unknown) => v === undefined || isText(v)

export const isBuild = (v: unknown): v is Build =>
  isRecord(v) && isRecord(v.details) && isRecord(v.answers) &&
  [v.details.name, v.details.scope, v.details.author].every(isText) &&
  Object.values(v.answers).every(
    (a) =>
      isRecord(a) && [a.choice, a.position, a.owner, a.next].every(isTextOrMissing) &&
      (a.notes === undefined || (isRecord(a.notes) && Object.values(a.notes).every(isText))),
  )

const filled = (s: string | undefined) => !!s?.trim()

export const isBuildEmpty = (b: Build) =>
  !Object.values(b.details).some(filled) &&
  !Object.values(b.answers).some(
    (a) => [a.choice, a.position, a.owner, a.next, ...Object.values(a.notes ?? {})].some(filled),
  )

export type Status = {
  state: 'empty' | 'partial' | 'complete'
  /** What a complete component still needs, in words. */
  missing: string[]
  openQuestions: string[]
  /** The position still has our wording. */
  unchanged: boolean
}

export function statusOf(content: ComponentContent, answer: Answer | undefined, suggestion: string): Status {
  const a = answer ?? {}
  const missing = [
    !filled(a.choice) && 'No option chosen',
    !filled(a.position) && 'No position written',
    !filled(a.owner) && 'No accountable person or role named',
    !filled(a.next) && 'No next step agreed',
  ].filter((m) => m !== false)
  const openQuestions = content.designQuestions.map((q) => q.question).filter((q) => !filled(a.notes?.[q]))
  const untouched = missing.length === 4 && openQuestions.length === content.designQuestions.length
  return {
    state: untouched ? 'empty' : missing.length === 0 ? 'complete' : 'partial',
    missing,
    openQuestions,
    unchanged: filled(a.position) && a.position!.trim() === suggestion,
  }
}

/** Fills only what is empty: our default option and our short position. Owners and next steps stay open on purpose. */
export function fillWithRecommendations(build: Build, suggestions: Map<string, string>): Build {
  const answers = { ...build.answers }
  for (const [id, position] of suggestions) {
    const a = answers[id] ?? {}
    answers[id] = {
      ...a,
      choice: filled(a.choice) ? a.choice : RECOMMENDED,
      position: filled(a.position) ? a.position : position,
    }
  }
  return { ...build, answers }
}

export const buildKey = (org: OrgId) => `builder-${org}`
