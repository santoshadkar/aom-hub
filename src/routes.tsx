import type { ComponentType } from 'react'
import { redirect, type LoaderFunctionArgs, type Params, type RouteObject } from 'react-router'
import { Layout } from './components/Layout'
import { OrgLayout } from './components/OrgLayout'
import {
  getArticle, getOrg, loadBuilder, loadComponent, loadComponentsOf, loadForAllOrgs, loadGlossary, loadMaturity,
  loadRoadmap, loadSelector,
} from './lib/content'
import { ErrorPage } from './pages/ErrorPage'
import { HomePage } from './pages/HomePage'

const notFound = () => new Response('Not found', { status: 404 })

/** A loader that shows the "not found" page when there is nothing to load. */
const load =
  <T,>(get: (params: Params) => T | undefined | Promise<T | undefined>) =>
  async ({ params }: LoaderFunctionArgs): Promise<T> => {
    const value = await get(params)
    if (value === undefined) throw notFound()
    return value
  }

/** The code of a page is downloaded on the first visit, at the same time as its content. */
const page = (get: () => Promise<ComponentType>) => async () => ({ Component: await get() })

const content = () => import('./lib/pageContent')

export const routes: RouteObject[] = [
  {
    element: <Layout />,
    HydrateFallback: () => <p className="p-8">Loading</p>,
    children: [
      {
        errorElement: <ErrorPage />,
        children: [
          { index: true, element: <HomePage /> },
          { path: 'sources', lazy: page(async () => (await import('./pages/SourcesPage')).SourcesPage) },
          { path: 'frameworks', loader: loadSelector, lazy: page(async () => (await import('./pages/FrameworksPage')).FrameworksPage) },
          { path: 'glossary', loader: loadGlossary, lazy: page(async () => (await import('./pages/GlossaryPage')).GlossaryPage) },
          { path: 'builder', lazy: page(async () => (await import('./pages/BuilderStartPage')).BuilderStartPage) },
          { path: 'compare', lazy: page(async () => (await import('./pages/ComparePage')).ComparePage) },
          {
            path: 'compare/:componentId',
            loader: load((p) => loadForAllOrgs(p.componentId ?? '')),
            lazy: page(async () => (await import('./pages/ComparePage')).CompareComponentPage),
          },
          {
            path: 'search',
            // Not awaited, so that the page appears before the index is ready.
            loader: () => ({ index: import('./lib/search').then((s) => s.loadIndex()) }),
            // The index does not depend on the query, so typing must not load it again.
            shouldRevalidate: () => false,
            lazy: page(async () => (await import('./pages/SearchPage')).SearchPage),
          },
          {
            path: ':org',
            id: 'org',
            loader: load((p) => getOrg(p.org)),
            element: <OrgLayout />,
            children: [
              {
                errorElement: <ErrorPage />,
                children: [
                  { index: true, loader: ({ params }) => redirect(`/${params.org}/overview`) },
                  {
                    path: 'canvas',
                    loader: load(async (p) => (await content()).getCanvas(p.org)),
                    lazy: page(async () => (await import('./pages/CanvasPage')).CanvasPage),
                  },
                  {
                    path: 'roles',
                    loader: load(async (p) => (await content()).getRaci(p.org)),
                    lazy: page(async () => (await import('./pages/RolesPage')).RolesPage),
                  },
                  {
                    path: 'cadence',
                    loader: load(async (p) => (await content()).getCadence(p.org)),
                    lazy: page(async () => (await import('./pages/CadencePage')).CadencePage),
                  },
                  {
                    path: 'metrics',
                    loader: load(async (p) => (await content()).getOrgMetrics(p.org)),
                    lazy: page(async () => (await import('./pages/MetricsPage')).MetricsPage),
                  },
                  {
                    path: 'risks',
                    loader: load(async (p) => (await content()).getRiskPage(p.org)),
                    lazy: page(async () => (await import('./pages/RisksPage')).RisksPage),
                  },
                  {
                    path: 'assessment',
                    loader: load((p) => loadMaturity(p.org)),
                    lazy: page(async () => (await import('./pages/AssessmentPage')).AssessmentPage),
                  },
                  {
                    path: 'roadmap',
                    loader: load((p) => loadRoadmap(p.org)),
                    lazy: page(async () => (await import('./pages/RoadmapPage')).RoadmapPage),
                  },
                  {
                    path: 'templates',
                    loader: load((p) => loadComponentsOf(p.org)),
                    lazy: page(async () => (await import('./pages/TemplatesPage')).TemplatesPage),
                  },
                  {
                    path: 'builder',
                    loader: load((p) => loadBuilder(p.org)),
                    // Moving between steps changes only the query, so there is nothing to load again.
                    shouldRevalidate: ({ currentParams, nextParams }) => currentParams.org !== nextParams.org,
                    lazy: page(async () => (await import('./pages/BuilderPage')).BuilderPage),
                  },
                  { path: 'components', lazy: page(async () => (await import('./pages/ComponentListPage')).ComponentListPage) },
                  {
                    path: 'components/:componentId',
                    loader: load((p) => loadComponent(p.org ?? '', p.componentId ?? '')),
                    lazy: page(async () => (await import('./pages/ComponentPage')).ComponentPage),
                  },
                  {
                    path: ':slug',
                    loader: load((p) => getArticle(p.org, p.slug)),
                    lazy: page(async () => (await import('./pages/ArticlePage')).ArticlePage),
                  },
                ],
              },
            ],
          },
          { path: '*', loader: () => { throw notFound() }, element: null },
        ],
      },
    ],
  },
]
