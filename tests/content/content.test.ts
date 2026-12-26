import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import type { z } from 'zod'
import {
  ARTICLES, CANVAS_GROUPS, CANVASES, COMPONENTS, HOME, loadAllComponents, ORGS, RACIS, SOURCES, TEMPLATES,
} from '@/lib/content'
import {
  articleSchema, canvasGroupSchema, canvasSchema, componentContentSchema, componentDefSchema, homeSchema, orgSchema,
  raciSchema, sourceSchema, templateSchema,
} from '@/schema'
import { contrast, findRuleBreaks, sharedSentences, similarity } from '@/schema/checks'

/** Highest allowed overlap between two tabs' versions of one component. A renamed copy scores above 0.6. */
const MAX_SIMILARITY = 0.1

const components = await loadAllComponents()

function check(schema: z.ZodType, value: unknown) {
  const result = schema.safeParse(value)
  expect(result.error?.issues.map((i) => `${i.path.join('.')}: ${i.message}`) ?? []).toEqual([])
  expect(findRuleBreaks(value)).toEqual([])
}
const expectUnique = (ids: (string | number)[]) => expect(new Set(ids).size).toBe(ids.length)

describe('every content file is valid', () => {
  it('home', () => check(homeSchema, HOME))
  it.each(ORGS.map((o) => [o.id, o] as const))('organisation %s', (_, o) => check(orgSchema, o))
  it.each(COMPONENTS.map((c) => [c.id, c] as const))('definition %s', (_, c) => check(componentDefSchema, c))
  it.each(SOURCES.map((s) => [s.id, s] as const))('source %s', (_, s) => check(sourceSchema, s))
  it.each(TEMPLATES.map((t) => [t.id, t] as const))('template %s', (_, t) => check(templateSchema, t))
  it.each(CANVASES.map((c) => [c.orgId, c] as const))('canvas %s', (_, c) => check(canvasSchema, c))
  it.each(CANVAS_GROUPS.map((g) => [g.label, g] as const))('canvas group %s', (_, g) => check(canvasGroupSchema, g))
  it.each(RACIS.map((r) => [r.orgId, r] as const))('RACI %s', (_, r) => check(raciSchema, r))
  it.each(ARTICLES.map((a) => [`${a.orgId}/${a.slug}`, a] as const))('article %s', (_, a) => {
    check(articleSchema, a)
    for (const s of a.sections)
      for (const b of s.blocks)
        if (b.type === 'table') for (const r of b.rows) expect(r).toHaveLength(b.columns.length)
  })
  it.each(components.map((c) => [c.path, c] as const))('%s', (path, { content }) => {
    check(componentContentSchema, content)
    expect(path).toBe(`../content/components/${content.orgId}/${content.componentId}.ts`)
  })
})

describe('content fits together', () => {
  it('has the 15 components and three organisations, with no duplicate ids', () => {
    expect(COMPONENTS.map((c) => c.order)).toEqual(Array.from({ length: 15 }, (_, i) => i + 1))
    expect(ORGS.map((o) => o.id)).toEqual(['service', 'gcc', 'product'])
    for (const list of [COMPONENTS, SOURCES, TEMPLATES]) expectUnique(list.map((x) => x.id))
    expectUnique(ARTICLES.map((a) => `${a.orgId}/${a.slug}`))
  })

  it('refers only to things that exist', () => {
    const has = (list: { id: string }[], id: string) => list.some((x) => x.id === id)
    for (const { path, content } of components) {
      expect(has(COMPONENTS, content.componentId), path).toBe(true)
      for (const id of content.templateIds) expect(has(TEMPLATES, id), `${path} template ${id}`).toBe(true)
      for (const id of content.sourceIds) expect(has(SOURCES, id), `${path} source ${id}`).toBe(true)
    }
    for (const a of [...ARTICLES, ...RACIS]) for (const id of a.sourceIds) expect(has(SOURCES, id), a.title).toBe(true)
  })

  it('writes each component for all three organisations or none, and gives each an overview', () => {
    const perComponent = Object.values(Object.groupBy(components, (c) => c.content.componentId))
    for (const group of perComponent) expect(group).toHaveLength(ORGS.length)
    // Other articles may belong to one organisation only, such as GCC maturity stages.
    for (const o of ORGS) expect(ARTICLES.some((x) => x.orgId === o.id && x.slug === 'overview'), o.id).toBe(true)
  })

  it('covers all 15 components once in every canvas', () => {
    const all = COMPONENTS.map((c) => c.id).sort()
    expect(CANVASES.map((c) => c.orgId).sort()).toEqual(ORGS.map((o) => o.id).sort())
    expect(CANVAS_GROUPS.flatMap((g) => g.componentIds).sort()).toEqual(all)
    for (const c of CANVASES) expect(c.cells.map((x) => x.componentId).sort(), c.orgId).toEqual(all)
  })

  it('has a sound RACI for every organisation', () => {
    expect(RACIS.map((r) => r.orgId).sort()).toEqual(ORGS.map((o) => o.id).sort())
    for (const r of RACIS) {
      const ids = r.roles.map((x) => x.id)
      expectUnique(ids)
      const used = new Set<string>()
      for (const a of r.activities) {
        const label = `${r.orgId}: ${a.activity}`
        const all = [a.accountable, ...a.responsible, ...a.consulted, ...a.informed]
        for (const id of all) expect(ids, label).toContain(id)
        all.forEach((id) => used.add(id))
        // Only accountable and responsible may be the same role.
        expectUnique([...new Set([a.accountable, ...a.responsible]), ...a.consulted, ...a.informed])
      }
      expect([...used].sort(), `${r.orgId}: every role takes part`).toEqual([...ids].sort())
    }
  })

  it('uses every source and template it publishes', () => {
    const sources = new Set([...components.map((c) => c.content), ...ARTICLES, ...RACIS].flatMap((x) => x.sourceIds))
    const templates = new Set(components.flatMap((c) => c.content.templateIds))
    expect(SOURCES.filter((s) => !sources.has(s.id)).map((s) => s.id)).toEqual([])
    expect(TEMPLATES.filter((t) => !templates.has(t.id)).map((t) => t.id)).toEqual([])
  })

  it('draws diagram links only between neighbouring rows', () => {
    for (const { path, content } of components) {
      const d = content.example.diagram
      if (!d) continue
      const row = new Map(d.layers.flatMap((l, i) => l.nodes.map((n) => [n.id, i] as const)))
      expectUnique(d.layers.flatMap((l) => l.nodes.map((n) => n.id)))
      for (const l of d.links)
        expect(Math.abs((row.get(l.from) ?? NaN) - (row.get(l.to) ?? NaN)), `${path} ${l.from} to ${l.to}`).toBe(1)
    }
  })
})

describe('tabs are genuinely different', () => {
  const pairs = <T,>(items: T[]) => items.flatMap((a, i) => items.slice(i + 1).map((b) => [a, b] as const))
  const cases = [
    ...pairs(components.map((c) => c.content)).filter(([a, b]) => a.componentId === b.componentId)
      .map(([a, b]) => [`${a.componentId}: ${a.orgId} and ${b.orgId}`, a, b] as const),
    ...pairs(ARTICLES).filter(([a, b]) => a.slug === b.slug)
      .map(([a, b]) => [`${a.slug}: ${a.orgId} and ${b.orgId}`, a, b] as const),
    ...pairs(CANVASES).map(([a, b]) => [`canvas: ${a.orgId} and ${b.orgId}`, a.cells, b.cells] as const),
    ...pairs(RACIS).map(([a, b]) => [`RACI: ${a.orgId} and ${b.orgId}`, a, b] as const),
  ]
  it.each(cases)('%s', (_, a, b) => {
    expect(sharedSentences(a, b)).toEqual([])
    expect(similarity(a, b)).toBeLessThan(MAX_SIMILARITY)
  })
})

describe('colours meet WCAG AA', () => {
  const css = readFileSync('src/index.css', 'utf8')
  const block = (selector: string) => {
    const body = css.split(`\n${selector} {`)[1]?.split('}')[0] ?? ''
    return Object.fromEntries([...body.matchAll(/--([\w-]+): (#[0-9a-f]{6})/g)].map((m) => [m[1], m[2]])) as Record<string, string>
  }
  const mix = (a: string, b: string, share: number) =>
    '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * share + parseInt(b.slice(i, i + 2), 16) * (1 - share)).toString(16).padStart(2, '0')).join('')
  const root = block(':root')
  const themes = { light: root, dark: { ...root, ...block('.dark') } }

  it.each(['light', 'dark'] as const)('%s theme', (mode) => {
    const t = themes[mode] as Record<'page' | 'surface' | 'ink' | 'muted' | 'control', string>
    const accents = [...ORGS.map((o) => o.accent[mode]), root[`accent-${mode}`]!]
    for (const bg of [t.page, t.surface, ...accents.map((a) => mix(a, t.page, 0.09))])
      for (const fg of [t.ink, t.muted]) expect(contrast(fg, bg), `${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5)
    for (const a of accents)
      for (const bg of [t.page, mix(a, t.page, 0.09)]) expect(contrast(a, bg), `${a} on ${bg}`).toBeGreaterThanOrEqual(4.5)
    expect(contrast(t.control, t.page)).toBeGreaterThanOrEqual(3)
  })
})
