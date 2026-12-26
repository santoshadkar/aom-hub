/**
 * Finds content files automatically. Dropping a valid file into src/content is enough to publish it.
 * This module is part of the first download, so it holds only what menus and routing need. Everything else loads with
 * its page: see `pageContent.ts`, `templates.ts`, `sources.ts` and `comparison.ts`.
 */
import type {
  Article, CanvasGroup, ComponentContent, ComponentDef, FocusActivities, Framework, GlossaryTerm, Home, Maturity, MaturityLevel,
  Org, OrgId, Roadmap, SelectorQuestion,
} from '@/schema'
import { canvasGroups } from '@/content/site/canvas'
import { componentDefs } from '@/content/site/components'
import { home } from '@/content/site/home'

export type Module<T> = { default: T }

const byOrder = (a: { order: number }, b: { order: number }) => a.order - b.order
export const values = <T>(modules: Record<string, Module<T>>) => Object.values(modules).map((m) => m.default)

const componentLoaders = import.meta.glob<Module<ComponentContent>>('../content/components/*/*.ts')

export const HOME: Home = home
export const CANVAS_GROUPS: CanvasGroup[] = canvasGroups
export const ORGS: Org[] = values(
  import.meta.glob<Module<Org>>('../content/orgs/*.ts', { eager: true }),
).sort(byOrder)
export const COMPONENTS: ComponentDef[] = [...componentDefs].sort(byOrder)
export const ARTICLES: Article[] = values(
  import.meta.glob<Module<Article>>('../content/articles/*/*.ts', { eager: true }),
).sort(byOrder)

export const getOrg = (id: string | undefined) => ORGS.find((o) => o.id === id)
export const getComponentDef = (id: string | undefined) => COMPONENTS.find((c) => c.id === id)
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
