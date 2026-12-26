import { describe, expect, it } from 'vitest'
import { loadSelector } from '@/lib/content'
import { recommend, type Answers } from '@/lib/selector'

const { frameworks, questions } = await loadSelector()
let combinations: Answers[] = [{}]
for (const q of questions) combinations = combinations.flatMap((a) => q.options.map((o) => ({ ...a, [q.id]: o.id })))

/** Answers in question order: org, teams, work, regulation, release, involvement. */
const pick = (list: string, layer: 'team' | 'scale') => {
  const values = list.split(' ')
  const answers = Object.fromEntries(questions.map((q, i) => [q.id, values[i]!]))
  return recommend(frameworks, questions, layer, answers)
}

describe('selector content', () => {
  it('refers only to real questions and answers, once each', () => {
    const real = new Set(questions.flatMap((q) => q.options.map((o) => `${q.id}:${o.id}`)))
    for (const f of frameworks) {
      const keys = [...f.fit, ...f.ruledOutBy].map((x) => `${x.question}:${x.answer}`)
      for (const k of keys) expect(real, `${f.id} ${k}`).toContain(k)
      expect(new Set(keys).size, f.id).toBe(keys.length)
    }
  })
})

describe('recommendation', () => {
  it('always answers, and every choice is the best one for somebody', () => {
    for (const layer of ['team', 'scale'] as const) {
      const winners = new Set(combinations.map((a) => recommend(frameworks, questions, layer, a).best.framework.id))
      expect([...winners].sort()).toEqual(frameworks.filter((f) => f.layer === layer).map((f) => f.id).sort())
    }
  })

  it('never recommends the Spotify model', () => {
    expect(frameworks.find((f) => f.id === 'spotify-model')?.layer).toBe('reference')
  })

  it('needs no scaling approach for one team', () => {
    for (const a of combinations.filter((x) => x.teams === 'one')) {
      const r = recommend(frameworks, questions, 'scale', a)
      expect(r.best.framework.id).toBe('light-coordination')
      expect(r.runnerUp).toBeUndefined()
      expect(r.ruledOut.length).toBeGreaterThan(0)
    }
  })

  it.each([
    ['service several requests some daily monthly', 'kanban', 'flight-levels'],
    ['gcc several portfolio high rare monthly', 'scrum', 'safe'],
    ['gcc few product some cycle monthly', 'scrum', 'nexus'],
    ['product few product low daily weekly', 'scrum', 'light-coordination'],
    ['product few product low cycle weekly', 'scrum', 'less'],
    ['gcc several product low cycle monthly', 'scrum', 'scrum-at-scale'],
    ['service one mixed low cycle weekly', 'scrum-with-kanban', 'light-coordination'],
  ])('%s gives %s and %s', (answers, team, scale) => {
    expect(pick(answers, 'team').best.framework.id).toBe(team)
    expect(pick(answers, 'scale').best.framework.id).toBe(scale)
  })

  it('reports exactly the single changes that lead to another choice', () => {
    const r = pick('gcc few product some cycle monthly', 'scale')
    expect(r.changes).toContainEqual(expect.objectContaining({ answer: 'One team', becomes: 'Light coordination, no scaling framework' }))
    for (const c of r.changes) expect(c.becomes).not.toBe(r.best.framework.name)
  })
})
