/**
 * Finds content files automatically. Dropping a valid file into src/content is enough to publish it.
 * Component pages load on demand; everything the menus need is loaded up front.
 */
import type { Article, Cadence, Canvas, CanvasGroup, Comparison, ComponentContent, ComponentDef, FocusActivities, Framework, GlossaryTerm, Home, Hybrid, Maturity, MaturityLevel, Org, OrgId, OrgMetrics, Raci, RiskPage, Roadmap, SelectorQuestion, SharedMetric, Source, Template } from '@/schema'
import { canvasGroups } from '@/content/site/canvas'
import { comparison, hybrids } from '@/content/site/comparison'
import { componentDefs } from '@/content/site/components'
import { sharedMetrics } from '@/content/metrics/shared'
import { home } from '@/content/site/home'
import { sources } from '@/content/sources'

type Module<T> = { default: T }

const byOrder = (a: { order: number }, b: { order: number }) => a.order - b.order
const values = <T>(modules: Record<string, Module<T>>) => Object.values(modules).map((m) => m.default)

const componentLoaders = import.meta.glob<Module<ComponentContent>>('../content/components/*/*.ts')

export const HOME: Home = home
export const COMPARISON: Comparison = comparison
export const HYBRIDS: Hybrid[] = hybrids
export const CANVAS_GROUPS: CanvasGroup[] = canvasGroups
export const SOURCES: Source[] = sources
export const ORGS: Org[] = values(
  import.meta.glob<Module<Org>>('../content/orgs/*.ts', { eager: true }),
).sort(byOrder)
export const COMPONENTS: ComponentDef[] = [...componentDefs].sort(byOrder)
export const TEMPLATES: Template[] = values(
  import.meta.glob<Module<Template>>('../content/templates/*.ts', { eager: true }),
)
export const ARTICLES: Article[] = values(
  import.meta.glob<Module<Article>>('../content/articles/*/*.ts', { eager: true }),
).sort(byOrder)

export const CANVASES: Canvas[] = values(
  import.meta.glob<Module<Canvas>>('../content/canvas/*.ts', { eager: true }),
)
export const RACIS: Raci[] = values(import.meta.glob<Module<Raci>>('../content/raci/*.ts', { eager: true }))

export const CADENCES: Cadence[] = values(import.meta.glob<Module<Cadence>>('../content/cadence/*.ts', { eager: true }))
export const SHARED_METRICS: SharedMetric[] = sharedMetrics
export const ORG_METRICS: OrgMetrics[] = values(
  import.meta.glob<Module<OrgMetrics>>(['../content/metrics/*.ts', '!../content/metrics/shared.ts'], { eager: true }),
)

export const RISK_PAGES: RiskPage[] = values(import.meta.glob<Module<RiskPage>>('../content/risks/*.ts', { eager: true }))

export const getRiskPage = (org: string | undefined) => RISK_PAGES.find((r) => r.orgId === org)
export const getCadence = (org: string | undefined) => CADENCES.find((c) => c.orgId === org)
export const getOrgMetrics = (org: string | undefined) => ORG_METRICS.find((m) => m.orgId === org)
export const getCanvas = (org: string | undefined) => CANVASES.find((c) => c.orgId === org)
export const getRaci = (org: string | undefined) => RACIS.find((r) => r.orgId === org)
export const getOrg = (id: string | undefined) => ORGS.find((o) => o.id === id)
export const getComponentDef = (id: string | undefined) => COMPONENTS.find((c) => c.id === id)
export const getSource = (id: string) => SOURCES.find((s) => s.id === id)
export const getTemplate = (id: string) => TEMPLATES.find((t) => t.id === id)
export const articlesFor = (org: OrgId) => ARTICLES.filter((a) => a.orgId === org)
export const getArticle = (org: string | undefined, slug: string | undefined) =>
  ARTICLES.find((a) => a.orgId === org && a.slug === slug)

const componentPath = (org: string, id: string) => `../content/components/${org}/${id}.ts`

export const isComponentWritten = (org: string, id: string) => componentPath(org, id) in componentLoaders

export async function loadComponent(org: string, id: string): Promise<ComponentContent | undefined> {
  return (await componentLoaders[componentPath(org, id)]?.())?.default
}

/** One component in every organisation type, in tab order. Undefined unless all of them exist. */
export async function loadForAllOrgs(id: string): Promise<ComponentContent[] | undefined> {
  const list = await Promise.all(ORGS.map((o) => loadComponent(o.id, id)))
  return list.every((c) => c !== undefined) ? list : undefined
}

/** All 15 components of one organisation, in order. */
export async function loadComponentsOf(org: string | undefined): Promise<ComponentContent[] | undefined> {
  if (!getOrg(org)) return undefined
  const list = await Promise.all(COMPONENTS.map((c) => loadComponent(org!, c.id)))
  return list.filter((c) => c !== undefined)
}

export type BuilderData = { contents: ComponentContent[]; roadmap: Roadmap; maturity: Maturity }
export async function loadBuilder(org: string | undefined): Promise<BuilderData | undefined> {
  const [contents, plan] = await Promise.all([loadComponentsOf(org), loadRoadmap(org)])
  return contents && plan && { contents, roadmap: plan.roadmap, maturity: plan.maturity }
}

export async function loadSelector(): Promise<{ frameworks: Framework[]; questions: SelectorQuestion[] }> {
  const [f, q] = await Promise.all([import('@/content/site/frameworks'), import('@/content/site/selector')])
  return { frameworks: f.frameworks, questions: q.selectorQuestions }
}
const maturityLoaders = import.meta.glob<Module<Maturity>>('../content/maturity/*.ts')
const roadmapLoaders = import.meta.glob<Module<Roadmap>>('../content/roadmap/*.ts')

export async function loadMaturity(org: string | undefined): Promise<{ maturity: Maturity; levels: MaturityLevel[] } | undefined> {
  const load = maturityLoaders[`../content/maturity/${org}.ts`]
  if (!load) return undefined
  const [m, l] = await Promise.all([load(), import('@/content/site/maturity-levels')])
  return { maturity: m.default, levels: l.maturityLevels }
}
export async function loadRoadmap(
  org: string | undefined,
): Promise<{ roadmap: Roadmap; focusActivities: FocusActivities; maturity: Maturity } | undefined> {
  const load = roadmapLoaders[`../content/roadmap/${org}.ts`]
  if (!load) return undefined
  const [r, f, m] = await Promise.all([load(), import('@/content/site/focus-activities'), loadMaturity(org)])
  return m && { roadmap: r.default, focusActivities: f.focusActivities, maturity: m.maturity }
}

export const loadGlossary = async (): Promise<GlossaryTerm[]> => (await import('@/content/site/glossary')).glossary

/** Every component file with its path, for validation. */
export async function loadAllComponents(): Promise<{ path: string; content: ComponentContent }[]> {
  return Promise.all(
    Object.entries(componentLoaders).map(async ([path, load]) => ({ path, content: (await load()).default })),
  )
}
