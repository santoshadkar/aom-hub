import { describe, expect, it } from 'vitest'
import { buildDocument, documentToMarkdown, escapeMarkdown, type DocInput } from '@/lib/aomDocument'
import { EMPTY_BUILD, fillWithRecommendations, isBuild, isBuildEmpty, OWN, statusOf, type Build } from '@/lib/builder'
import { CANVAS_GROUPS, COMPONENTS, getComponentDef, getOrg, loadBuilder, ORGS } from '@/lib/content'
import { getCanvas } from '@/lib/pageContent'
import { fileSlug } from '@/lib/download'

const { contents } = (await loadBuilder('gcc'))!
const suggestions = new Map(getCanvas('gcc')!.cells.map((c) => [c.componentId, c.position]))
const metrics = contents.find((c) => c.componentId === 'metrics')!
const input = (build: Build, more: Partial<DocInput> = {}): DocInput => ({
  org: getOrg('gcc')!, build, contents, suggestions, groups: CANVAS_GROUPS, nameOf: (id) => getComponentDef(id)!.name,
  gaps: [], phases: [], date: '1 Jan 2027', ...more,
})
const build = (answer: Build['answers'][string], name = 'Test'): Build => ({ details: { name, scope: '', author: '' }, answers: { metrics: answer } })

describe('status', () => {
  it('moves from empty to complete, and lists what is missing', () => {
    expect(statusOf(metrics, undefined, 'x').state).toBe('empty')
    const part = statusOf(metrics, { choice: OWN, position: '  ' }, 'x')
    expect(part.state).toBe('partial')
    expect(part.missing).toHaveLength(3)
    expect(statusOf(metrics, { choice: OWN, position: 'p', owner: 'o', next: 'n' }, 'x').state).toBe('complete')
  })
  it('counts an answered question as a start, and notices our own wording', () => {
    const q = metrics.designQuestions[0]!.question
    const s = statusOf(metrics, { notes: { [q]: 'Yes' } }, 'x')
    expect(s.state).toBe('partial')
    expect(s.openQuestions).not.toContain(q)
    expect(statusOf(metrics, { position: ' same ' }, 'same').unchanged).toBe(true)
  })
})

describe('first draft', () => {
  it('fills only empty fields and leaves owners open', () => {
    const filled = fillWithRecommendations(build({ position: 'Ours' }), suggestions)
    expect(Object.keys(filled.answers)).toHaveLength(COMPONENTS.length)
    expect(filled.answers.metrics).toMatchObject({ position: 'Ours', choice: 'recommended' })
    expect(filled.answers.governance?.owner).toBeUndefined()
    expect(isBuild(filled)).toBe(true)
  })
})

describe('saved builds', () => {
  it('rejects damaged data', () => {
    const d = EMPTY_BUILD.details
    for (const bad of [null, {}, { details: d }, { details: { ...d, name: 1 }, answers: {} }, { details: d, answers: { a: 'x' } }, { details: d, answers: { a: { notes: { q: 5 } } } }, { details: d, answers: { a: { owner: 'x'.repeat(10_001) } } }])
      expect(isBuild(bad)).toBe(false)
    expect(isBuildEmpty(EMPTY_BUILD)).toBe(true)
    expect(isBuildEmpty(build({ position: '  ' }, ''))).toBe(true)
    expect(isBuildEmpty(build({ next: 'x' }, ''))).toBe(false)
  })
})

describe('document', () => {
  it('contains every component, gap and open question when nothing is answered', () => {
    const md = documentToMarkdown(buildDocument(input(EMPTY_BUILD)))
    for (const c of COMPONENTS) expect(md).toContain(`## ${c.order}. ${c.name}`)
    expect(md.match(/- \[ \] No accountable person or role named/g)).toHaveLength(15)
    for (const c of contents) for (const q of c.designQuestions) expect(md).toContain(`- ${q.question}`)
    expect(md).toContain('**Components complete:** 0 of 15')
    expect(md).not.toMatch(/undefined|null|\[object/)
  })

  it('shows what was written, and moves answered questions out of the open list', () => {
    const q = metrics.designQuestions[0]!.question
    const md = documentToMarkdown(buildDocument(input(build({ choice: metrics.options[1]!.name, position: 'We measure value.', owner: 'Head', next: 'Start', notes: { [q]: 'Cost only.' } }))))
    expect(md).toContain('# Agile Operating Model: Test')
    expect(md).toContain(metrics.options[1]!.description)
    expect(md.match(/We measure value\./g)).toHaveLength(2)
    expect(md).toContain(`**${q}** Cost only.`)
    expect(md).not.toContain(`- ${q}`)
    expect(md).toContain('**Components complete:** 1 of 15')
  })

  it('says so when nothing is open, and adds gaps and phases when they exist', () => {
    const all: Build = {
      details: { name: '', scope: 's', author: 'a' },
      answers: Object.fromEntries(contents.map((c) => [c.componentId, { choice: OWN, position: 'p', owner: 'o', next: 'n', notes: Object.fromEntries(c.designQuestions.map((q) => [q.question, 'a'])) }])),
    }
    const md = documentToMarkdown(buildDocument(input(all, {
      gaps: [{ componentId: 'metrics', level: 2, now: 'Now.', next: 'Later.', action: 'Act.' }],
      phases: [{ name: 'Pilot', when: 'Weeks 1 to 4', purpose: 'Try it.' }],
    })))
    expect(md).toContain('Every design question has an answer.')
    expect(md).not.toContain('Still open')
    expect(md).toContain('## Largest maturity gaps')
    expect(md).toContain('**Pilot: Weeks 1 to 4:** Try it.')
  })

  it('keeps written text from breaking the structure', () => {
    expect(escapeMarkdown('# big\n> quote\n<img src=x>\n---\n- item')).toBe('\\# big\n\\> quote\n&lt;img src=x>\n\\---\n- item')
    const md = documentToMarkdown(buildDocument(input(build({ position: 'One\n\n## Fake heading' }))))
    expect(md).not.toMatch(/^## Fake/m)
  })

  it('works for every organisation type', async () => {
    for (const o of ORGS) {
      const data = (await loadBuilder(o.id))!
      expect(data.contents.map((c) => c.componentId)).toEqual(COMPONENTS.map((c) => c.id))
    }
  })
})

it('makes safe file names', () => {
  expect(fileSlug('Agile Operating Model: Pool & Spa / Ltd.')).toBe('agile-operating-model-pool-spa-ltd')
  expect(fileSlug('???')).toBe('')
})
