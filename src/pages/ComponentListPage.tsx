import { Link } from 'react-router'
import { useOrg } from '@/components/OrgLayout'
import { PageTitle } from '@/components/ui'
import { COMPONENTS, isComponentWritten } from '@/lib/content'

export function ComponentListPage() {
  const org = useOrg()
  const written = COMPONENTS.filter((c) => isComponentWritten(org.id, c.id)).length
  return (
    <>
      <PageTitle documentTitle={`Components, ${org.shortName}`}>The {COMPONENTS.length} components</PageTitle>
      <p className="mt-4 max-w-prose text-muted">
        Each component is one part of the operating model, written for this type of organisation.
        {written < COMPONENTS.length && ` ${written} of ${COMPONENTS.length} can be opened in this version.`}
      </p>
      <ol className="mt-8 divide-y divide-line border-y border-line">
        {COMPONENTS.map((c) => (
          <li key={c.id} className="grid gap-x-8 gap-y-1 py-5 md:grid-cols-[2rem_2fr_3fr]">
            <span className="text-muted tabular-nums" aria-hidden>
              {c.order}
            </span>
            {isComponentWritten(org.id, c.id) ? (
              <Link className="link font-semibold" to={`/${org.id}/components/${c.id}`}>
                {c.name}
              </Link>
            ) : (
              <span className="font-semibold">
                {c.name} <span className="ml-1 text-sm font-normal text-muted">(not yet written)</span>
              </span>
            )}
            <span className="text-muted">{c.summary}</span>
          </li>
        ))}
      </ol>
    </>
  )
}
