import { redirect, type LoaderFunctionArgs, type RouteObject } from 'react-router'
import { Layout } from './components/Layout'
import { OrgLayout } from './components/OrgLayout'
import { getArticle, getCadence, getCanvas, getOrg, getOrgMetrics, getRaci, getRiskPage, loadBuilder, loadComponent, loadComponentsOf, loadForAllOrgs, loadGlossary, loadMaturity, loadRoadmap, loadSelector } from './lib/content'
import { loadIndex } from './lib/search'
import { ArticlePage } from './pages/ArticlePage'
import { AssessmentPage } from './pages/AssessmentPage'
import { BuilderPage } from './pages/BuilderPage'
import { BuilderStartPage } from './pages/BuilderStartPage'
import { CadencePage } from './pages/CadencePage'
import { CanvasPage } from './pages/CanvasPage'
import { CompareComponentPage, ComparePage } from './pages/ComparePage'
import { ComponentListPage } from './pages/ComponentListPage'
import { ComponentPage } from './pages/ComponentPage'
import { ErrorPage } from './pages/ErrorPage'
import { FrameworksPage } from './pages/FrameworksPage'
import { GlossaryPage } from './pages/GlossaryPage'
import { HomePage } from './pages/HomePage'
import { MetricsPage } from './pages/MetricsPage'
import { RisksPage } from './pages/RisksPage'
import { RoadmapPage } from './pages/RoadmapPage'
import { RolesPage } from './pages/RolesPage'
import { SearchPage } from './pages/SearchPage'
import { SourcesPage } from './pages/SourcesPage'
import { TemplatesPage } from './pages/TemplatesPage'

const notFound = () => new Response('Not found', { status: 404 })

function found<T>(value: T | undefined): T {
  if (value === undefined) throw notFound()
  return value
}

const componentLoader = async ({ params }: LoaderFunctionArgs) =>
  found(await loadComponent(params.org ?? '', params.componentId ?? ''))

const articleLoader = ({ params }: LoaderFunctionArgs) => found(getArticle(params.org, params.slug))

const orgLoader = ({ params }: LoaderFunctionArgs) => found(getOrg(params.org))

export const routes: RouteObject[] = [
  {
    element: <Layout />,
    HydrateFallback: () => <p className="p-8">Loading</p>,
    children: [
      {
        errorElement: <ErrorPage />,
        children: [
          { index: true, element: <HomePage /> },
          { path: 'sources', element: <SourcesPage /> },
          { path: 'frameworks', loader: loadSelector, element: <FrameworksPage /> },
          { path: 'glossary', loader: loadGlossary, element: <GlossaryPage /> },
          { path: 'builder', element: <BuilderStartPage /> },
          { path: 'compare', element: <ComparePage /> },
          {
            path: 'compare/:componentId',
            loader: async ({ params }) => found(await loadForAllOrgs(params.componentId ?? '')),
            element: <CompareComponentPage />,
          },
          // The index does not depend on the query, so typing must not load it again.
          { path: 'search', loader: loadIndex, shouldRevalidate: () => false, element: <SearchPage /> },
          {
            path: ':org',
            id: 'org',
            loader: orgLoader,
            element: <OrgLayout />,
            children: [
              {
                errorElement: <ErrorPage />,
                children: [
                  { index: true, loader: ({ params }) => redirect(`/${params.org}/overview`) },
                  { path: 'canvas', loader: ({ params }) => found(getCanvas(params.org)), element: <CanvasPage /> },
                  { path: 'roles', loader: ({ params }) => found(getRaci(params.org)), element: <RolesPage /> },
                  { path: 'cadence', loader: ({ params }) => found(getCadence(params.org)), element: <CadencePage /> },
                  { path: 'metrics', loader: ({ params }) => found(getOrgMetrics(params.org)), element: <MetricsPage /> },
                  { path: 'risks', loader: ({ params }) => found(getRiskPage(params.org)), element: <RisksPage /> },
                  { path: 'assessment', loader: async ({ params }) => found(await loadMaturity(params.org)), element: <AssessmentPage /> },
                  { path: 'roadmap', loader: async ({ params }) => found(await loadRoadmap(params.org)), element: <RoadmapPage /> },
                  { path: 'templates', loader: async ({ params }) => found(await loadComponentsOf(params.org)), element: <TemplatesPage /> },
                  {
                    path: 'builder',
                    loader: async ({ params }) => found(await loadBuilder(params.org)),
                    // Moving between steps changes only the query, so there is nothing to load again.
                    shouldRevalidate: ({ currentParams, nextParams }) => currentParams.org !== nextParams.org,
                    element: <BuilderPage />,
                  },
                  { path: 'components', element: <ComponentListPage /> },
                  { path: 'components/:componentId', loader: componentLoader, element: <ComponentPage /> },
                  { path: ':slug', loader: articleLoader, element: <ArticlePage /> },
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
