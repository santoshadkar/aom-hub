import { describe, expect, it } from 'vitest'
import { contrast, findRuleBreaks, sharedSentences, similarity } from '@/schema/checks'

describe('content checks catch bad content', () => {
  it.each([
    ['Lorem ipsum dolor'], ['Details TBD'], ['We use SAFe 6.0 here'], ['Cuts cost by 40%'],
    ['Saves 12 per cent'], ['Research shows it works'], ['Fast \u2014 and safe'],
  ])('flags "%s"', (text) => expect(findRuleBreaks({ a: [text] })).toHaveLength(1))

  it('allows ordinary prose', () =>
    expect(findRuleBreaks({ a: 'A squad of 10 or fewer people uses Core SAFe.' })).toEqual([]))

  it('scores a renamed copy as near identical and new text as different', () => {
    const a = { t: 'Each squad owns a slice of the value stream and can release without waiting for others.' }
    const renamed = { t: a.t.replace('squad', 'pod') }
    const other = { t: 'Contracts should fund capacity, with outcomes reviewed by the client every quarter.' }
    expect(similarity(a, renamed)).toBeGreaterThan(0.6)
    expect(similarity(a, other)).toBe(0)
    expect(sharedSentences(a, { x: a.t })).toHaveLength(1)
  })

  it('computes contrast', () => expect(contrast('#000000', '#ffffff')).toBeCloseTo(21))
})
