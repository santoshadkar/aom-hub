import { redirect, type LoaderFunctionArgs, type RouteObject } from 'react-router'
import { Layout } from './components/Layout'
import { OrgLayout } from './components/OrgLayout'
import { getArticle, getOrg, loadComponent } from './lib/content'
import { ArticlePage } from './pages/ArticlePage'
import { ComponentListPage } from './pages/ComponentListPage'
import { ComponentPage } from './pages/ComponentPage'
import { ErrorPage } from './pages/ErrorPage'
import { HomePage } from './pages/HomePage'
import { SourcesPage } from './pages/SourcesPage'

const notFound = () => new Response('Not found', { status: 404 })

export async function componentLoader({ params }: LoaderFunctionArgs) {
  const content = await loadComponent(params.org ?? '', params.componentId ?? '')
  if (!content) throw notFound()
  return content
}

export function articleLoader({ params }: LoaderFunctionArgs) {
  const article = getArticle(params.org, params.slug)
  if (!article) throw notFound()
  return article
}

function orgLoader({ params }: LoaderFunctionArgs) {
  const org = getOrg(params.org)
  if (!org) throw notFound()
  return org
}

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
