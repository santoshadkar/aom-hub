import type { Framework, SelectorQuestion } from '@/schema'

/** Question id to chosen option id. */
export type Answers = Record<string, string>
export type Layer = 'team' | 'scale'

export type Scored = {
  framework: Framework
  score: number
  reasonsFor: string[]
  reasonsAgainst: string[]
}
export type Change = { question: string; answer: string; becomes: string }
export type Recommendation = {
  best: Scored
  /** The next choice, when at least one other is not ruled out. */
  runnerUp?: Scored
  /** One point or less separates the first two. */
  close: boolean
  ruledOut: { framework: Framework; reason: string }[]
  /** Single answers that would lead to a different first choice. */
  changes: Change[]
}

const chosen = (answers: Answers) => (f: { question: string; answer: string }) => answers[f.question] === f.answer

function rank(frameworks: Framework[], layer: Layer, answers: Answers) {
  const ruledOut: Recommendation['ruledOut'] = []
  const scored: Scored[] = []
  for (const framework of frameworks.filter((f) => f.layer === layer)) {
    const stop = framework.ruledOutBy.find(chosen(answers))
    if (stop) {
      ruledOut.push({ framework, reason: stop.reason })
      continue
    }
    const fits = framework.fit.filter(chosen(answers))
    scored.push({
      framework,
      score: fits.reduce((sum, f) => sum + f.score, 0),
      // Strongest reason first.
      reasonsFor: fits.filter((f) => f.score > 0).sort((a, b) => b.score - a.score).map((f) => f.reason),
      reasonsAgainst: fits.filter((f) => f.score < 0).sort((a, b) => a.score - b.score).map((f) => f.reason),
    })
  }
  // The sort is stable, so on a tie the earlier entry wins. Content lists the lightest choice first.
  scored.sort((a, b) => b.score - a.score)
  return { scored, ruledOut }
}

export function recommend(
  frameworks: Framework[],
  questions: SelectorQuestion[],
  layer: Layer,
  answers: Answers,
): Recommendation {
  const { scored, ruledOut } = rank(frameworks, layer, answers)
  const [best, runnerUp] = scored
  if (!best) throw new Error(`Every ${layer} choice is ruled out`)

  const changes: Change[] = []
  for (const q of questions)
    for (const o of q.options) {
      if (answers[q.id] === o.id) continue
      const other = rank(frameworks, layer, { ...answers, [q.id]: o.id }).scored[0]
      if (other && other.framework.id !== best.framework.id)
        changes.push({ question: q.question, answer: o.label, becomes: other.framework.name })
    }
  return { best, runnerUp, close: !!runnerUp && best.score - runnerUp.score <= 1, ruledOut, changes }
}

export const isComplete = (questions: SelectorQuestion[], answers: Answers) =>
  questions.every((q) => q.options.some((o) => o.id === answers[q.id]))
