import { isRouteErrorResponse, Link, useRouteError } from 'react-router'
import { PageTitle } from '@/components/ui'

export function ErrorPage() {
  const error = useRouteError()
  const missing = isRouteErrorResponse(error) && error.status === 404
  if (!missing) console.error(error)
  return (
    <>
      <PageTitle documentTitle={missing ? 'Page not found' : 'Page could not load'}>
        {missing ? 'Page not found' : 'This page could not load'}
      </PageTitle>
      <p className="mt-4 max-w-prose">
        {missing
          ? 'The address may be mistyped, or this topic may not be written yet.'
          : 'Reload the page to try again. If it keeps failing, the site may have been updated since you opened it.'}
      </p>
      <p className="mt-6">
        <Link className="link" to="/">
          Go to the home page
        </Link>
      </p>
    </>
  )
}
