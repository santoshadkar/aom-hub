import { useState } from 'react'
import { Link, useLoaderData } from 'react-router'
import { PageTitle } from '@/components/ui'
import { getComponentDef } from '@/lib/content'
import { getSource } from '@/lib/sources'
import type { GlossaryTerm } from '@/schema'

export function GlossaryPage() {
  const terms = useLoaderData() as GlossaryTerm[]
  const [filter, setFilter] = useState('')
  const wanted = filter.trim().toLowerCase()
  const shown = terms.filter((t) => `${t.term} ${t.definition}`.toLowerCase().includes(wanted))
  const groups = [...Map.groupBy(shown, (t) => t.term[0]!.toUpperCase())]

  return (
    <>
      <PageTitle documentTitle="Glossary">Glossary</PageTitle>
      <p className="mt-5 max-w-2xl text-lg text-muted">
        What we mean by the words in this portal. Other organisations may use them differently.
      </p>
      <div className="mt-8 max-w-sm">
        <label htmlFor="glossary-filter" className="font-medium">
          Filter terms
        </label>
        <input
          id="glossary-filter"
          type="search"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="mt-1 block w-full rounded-md border border-control bg-page px-3 py-2"
        />
      </div>
      <p role="status" className="mt-3 text-sm text-muted">
        {shown.length === terms.length ? `${terms.length} terms` : `${shown.length} of ${terms.length} terms`}
      </p>
      {groups.map(([letter, list]) => (
        <section key={letter} aria-labelledby={`letter-${letter}`} className="mt-10">
          <h2 id={`letter-${letter}`} className="text-2xl font-bold">
            {letter}
          </h2>
          <dl className="mt-3 divide-y divide-line border-y border-line">
            {list.map((t) => (
              <div key={t.id} id={t.id} className="grid gap-x-8 gap-y-1 py-4 md:grid-cols-[2fr_3fr]">
                <dt className="font-semibold">{t.term}</dt>
                <dd className="max-w-prose">
                  {t.definition}
                  {(t.componentId || t.sourceId) && (
                    <span className="mt-1 block text-sm text-muted">
                      {t.componentId && (
                        <>
                          More in{' '}
                          <Link className="link" to={`/compare/${t.componentId}`}>
                            {getComponentDef(t.componentId)?.name}
                          </Link>
                          .{' '}
                        </>
                      )}
                      {t.sourceId && (
                        <>
                          Source:{' '}
                          <a className="link" href={getSource(t.sourceId)?.url} rel="noreferrer">
                            {getSource(t.sourceId)?.title}
                          </a>
                          .
                        </>
                      )}
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </>
  )
}
