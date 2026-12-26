import { redirect, type LoaderFunctionArgs, type RouteObject } from 'react-router'
import { Layout } from './components/Layout'
import { OrgLayout } from './components/OrgLayout'
import { getArticle, getCadence, getCanvas, getOrg, getOrgMetrics, getRaci, getRiskPage, loadComponent } from './lib/content'
import { ArticlePage } from './pages/ArticlePage'
import { CadencePage } from './pages/CadencePage'
import { CanvasPage } from './pages/CanvasPage'
import { ComponentListPage } from './pages/ComponentListPage'
import { ComponentPage } from './pages/ComponentPage'
import { ErrorPage } from './pages/ErrorPage'
import { HomePage } from './pages/HomePage'
import { MetricsPage } from './pages/MetricsPage'
import { RisksPage } from './pages/RisksPage'
import { RolesPage } from './pages/RolesPage'
import { SourcesPage } from './pages/SourcesPage'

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
