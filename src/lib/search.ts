/** Search over all content, in the browser. The index is built the first time someone opens Search. */
import type { ComponentContent, Framework, GlossaryTerm, Maturity, OrgId, Roadmap } from '@/schema'
import { COMPARISON, HYBRIDS } from './comparison'
import { ARTICLES, getComponentDef, getOrg, HOME, loadAllComponents, loadGlossary, loadRoadmap, loadSelector, ORGS } from './content'
import { CADENCES, CANVASES, ORG_METRICS, RACIS, RISK_PAGES, SHARED_METRICS } from './pageContent'
import { SOURCES } from './sources'
import { TEMPLATES } from './templates'

export type SearchDoc = {
  url: string
  title: string
  /** Where it lives, such as "GCC, Governance". */
  place: string
  /** Missing for shared pages, which match every filter. */
  org?: OrgId
  text: string
}

const IDS = new Set(['id', 'orgId', 'componentId', 'componentIds', 'templateIds', 'sourceIds', 'sourceId', 'slug', 'type'])

/** All readable text in a value, without ids. */
function textOf(value: unknown): string {
  if (typeof value === 'string') return /[.?!]$/.test(value) ? value : `${value}.`
  if (Array.isArray(value)) return value.map(textOf).filter(Boolean).join(' ')
  if (value && typeof value === 'object')
    return Object.entries(value).filter(([k]) => !IDS.has(k)).map(([, v]) => textOf(v)).filter(Boolean).join(' ')
  return ''
}

/** Hash ids here must match the section ids on ComponentPage. Tested in tests/app. */
const COMPONENT_SECTIONS: { id: string; label: string; pick: (c: ComponentContent) => unknown }[] = [
  { id: 'purpose', label: 'Purpose', pick: (c) => [c.purpose, c.execSummary] },
  { id: 'questions', label: 'Key design questions', pick: (c) => c.designQuestions },
  { id: 'options', label: 'Design options', pick: (c) => c.options },
  { id: 'default', label: 'Recommended default', pick: (c) => [c.recommendedDefault, c.regulatedNote, c.regionalNote] },
  { id: 'steps', label: 'How to define it', pick: (c) => c.steps },
  { id: 'reference', label: 'Reference table', pick: (c) => c.referenceTable },
  { id: 'inputs-outputs', label: 'Inputs and outputs', pick: (c) => [c.inputs, c.outputs] },
  { id: 'owner', label: 'Owner', pick: (c) => c.owner },
  { id: 'example', label: 'Illustrative example', pick: (c) => [c.example.title, c.example.context, c.example.body] },
  { id: 'anti-patterns', label: 'Anti-patterns', pick: (c) => c.antiPatterns },
  { id: 'measures', label: 'Measures of success', pick: (c) => c.measures },
]

type Input = {
  components: ComponentContent[]
  frameworks: Framework[]
  glossary: GlossaryTerm[]
  maturity: Maturity[]
  roadmaps: Roadmap[]
}

export function buildIndex({ components, frameworks, glossary, maturity, roadmaps }: Input): SearchDoc[] {
  const docs: SearchDoc[] = []
  const short = (org: OrgId) => getOrg(org)?.shortName ?? org
  const add = (org: OrgId, page: string, place: string, title: string, value: unknown) => {
    const text = textOf(value)
    if (text) docs.push({ url: `/${org}/${page}`, title, place: `${short(org)}, ${place}`, org, text })
  }

  for (const c of components) {
    const name = getComponentDef(c.componentId)?.name ?? c.componentId
    for (const s of COMPONENT_SECTIONS) {
      const title = s.id === 'reference' ? (c.referenceTable?.title ?? s.label) : s.label
      add(c.orgId, `components/${c.componentId}#${s.id}`, name, `${name}: ${title}`, s.pick(c))
    }
  }
  for (const a of ARTICLES)
    for (const s of a.sections) add(a.orgId, `${a.slug}#${s.id}`, a.navTitle, s.heading, s.blocks)
  for (const c of CANVASES) add(c.orgId, 'canvas', 'Canvas', c.title, [c.execSummary, c.cells])
  for (const r of RACIS)
    add(r.orgId, 'roles', 'Roles and RACI', r.title, [
      r.execSummary, r.roles.map((x) => [x.name, x.purpose, x.decides]), r.roleChanges, r.activities.map((x) => x.activity), r.notes,
    ])
  for (const c of CADENCES)
    for (const e of c.events)
      add(c.orgId, 'cadence#events', 'Cadence', e.name, [e.rhythm, e.length, e.who, e.purpose, e.output])
  for (const m of ORG_METRICS) {
    const notes = new Map(m.sharedNotes.map((n) => [n.metricId, n.note]))
    for (const x of [...m.metrics, ...SHARED_METRICS])
      add(m.orgId, `metrics#${x.category}`, 'Metrics', x.name, [x.definition, x.howToMeasure, x.watchOut, notes.get(x.id) ?? []])
  }
  for (const r of RISK_PAGES) {
    for (const x of r.antiPatterns) add(r.orgId, 'risks#patterns', 'Anti-patterns', x.name, [x.looksLike, x.whyItHappens, x.firstStep])
    for (const x of r.risks) add(r.orgId, 'risks#risks', 'Risks', x.name, [x.cause, x.effect, x.earlySign, x.response, x.owner])
  }
  for (const m of maturity)
    for (const i of m.items) {
      const name = getComponentDef(i.componentId)?.name ?? i.componentId
      add(m.orgId, `assessment#${i.componentId}`, 'Maturity assessment', `${name}: maturity levels`, [i.levels, i.early, i.later])
    }
  for (const r of roadmaps)
    for (const p of r.phases)
      add(r.orgId, `roadmap#${p.id}`, 'Roadmap', `${p.name} phase`, [p.purpose, p.activities, p.entry, p.exit, p.roles, p.deliverables, p.risks])
  for (const t of TEMPLATES)
    for (const o of ORGS) {
      const used = components.some((c) => c.orgId === o.id && c.templateIds.includes(t.id))
      if (used) add(o.id, `templates#${t.id}`, 'Template', t.name, [t.purpose, t.fields, t.orgNotes[o.id]])
    }

  const shared = (url: string, place: string, title: string, value: unknown) => docs.push({ url, place, title, text: textOf(value) })
  for (const f of frameworks)
    shared(`/frameworks#${f.id}`, 'Frameworks', f.name, [f.summary, f.keyIdeas, f.suits, f.doesNotSuit, f.startWith, f.editions ?? []])
  for (const g of glossary) shared(`/glossary#${g.id}`, 'Glossary', g.term, g.definition)
  for (const h of HYBRIDS) shared(`/compare#${h.id}`, 'Hybrid case', h.name, [h.situation, h.startWhy, h.borrow.map((b) => b.why), h.tensions, h.firstStep])
  shared('/builder', 'Builder', HOME.builderHeading, HOME.builderText)
  shared('/compare#overall', 'Compare', COMPARISON.heading, COMPARISON.rows)
  for (const s of SOURCES) shared('/sources', 'Sources', s.title, [s.publisher, s.versionOrDate, s.usedFor])
  return docs
}

let index: Promise<SearchDoc[]> | undefined
export function loadIndex(): Promise<SearchDoc[]> {
  index ??= Promise.all([
    loadAllComponents(),
    loadSelector(),
    loadGlossary(),
    Promise.all(ORGS.map((o) => loadRoadmap(o.id))),
  ])
    .then(([components, { frameworks }, glossary, plans]) => {
      const loaded = plans.filter((p) => p !== undefined)
      return buildIndex({
        components: components.map((c) => c.content),
        frameworks,
        glossary,
        maturity: loaded.map((p) => p.maturity),
        roadmaps: loaded.map((p) => p.roadmap),
      })
    })
    .catch((error: unknown) => {
      // Let the next visit try again, for example after a lost connection.
      index = undefined
      throw error
    })
  return index
}

const SMALL = new Set('a an and are as at be by can do for from how i in is it my of on or our should that the to we what when who why with'.split(' '))

/** Search words, without small words and plural endings. "Contracts" also finds "contract". */
export function toTerms(query: string): string[] {
  const words = query.toLowerCase().match(/[a-z0-9]+/g) ?? []
  const useful = words.filter((w) => !SMALL.has(w))
  return [...new Set((useful.length ? useful : words).map((w) => (w.length > 4 ? w.replace(/(ies|s)$/, '') : w)))]
}

/** Matches words that begin with any of the terms. Terms hold only letters and digits. */
export const termPattern = (terms: string[]) => new RegExp(`\\b(?:${terms.join('|')})[a-z0-9]*`, 'gi')

export function search(docs: SearchDoc[], query: string, org?: string): SearchDoc[] {
  const terms = toTerms(query)
  if (terms.length === 0) return []
  const patterns = terms.map((t) => termPattern([t]))
  const phrase = query.trim().toLowerCase()
  const count = (s: string, p: RegExp) => s.match(p)?.length ?? 0

  return docs
    .filter((d) => !org || !d.org || d.org === org)
    .map((doc) => {
      let score = 0
      for (const p of patterns) {
        const inTitle = count(doc.title, p)
        const inText = count(doc.text, p)
        // Every word must appear somewhere.
        if (inTitle + inText === 0) return { doc, score: 0 }
        score += Math.min(inTitle, 1) * 6 + Math.min(inText, 4)
      }
      if (doc.title.toLowerCase().startsWith(phrase)) score += 10
      else if (doc.title.toLowerCase().includes(phrase)) score += 5
      // The exact phrase matters more than the same words far apart.
      if (terms.length > 1 && doc.text.toLowerCase().includes(phrase)) score += 10
      return { doc, score }
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.doc)
}

/** About 200 characters around the exact phrase, or else the first matching word. Cut at whole words. */
export function snippet(text: string, query: string, length = 200): string {
  const phraseAt = text.toLowerCase().indexOf(query.trim().toLowerCase())
  const at = phraseAt >= 0 ? phraseAt : text.search(termPattern(toTerms(query)))
  let start = Math.max(0, at - 60)
  if (start > 0) start = text.indexOf(' ', start) + 1
  let end = Math.min(text.length, start + length)
  if (end < text.length) end = text.lastIndexOf(' ', end)
  return `${start > 0 ? '... ' : ''}${text.slice(start, end)}${end < text.length ? ' ...' : ''}`
}
