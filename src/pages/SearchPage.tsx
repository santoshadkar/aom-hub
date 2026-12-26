import { useDeferredValue, useState } from 'react'
import { Link, useLoaderData, useSearchParams } from 'react-router'
import { PageTitle } from '@/components/ui'
import { ORGS } from '@/lib/content'
import { search, snippet, termPattern, toTerms, type SearchDoc } from '@/lib/search'

const PAGE = 25

function Marked({ text, terms }: { text: string; terms: string[] }) {
  const pattern = termPattern(terms)
  const parts = text.split(pattern)
  const hits = text.match(pattern) ?? []
  return parts.map((p, i) => (
    <span key={i}>
      {p}
      {hits[i] && <mark className="bg-transparent font-semibold text-ink underline decoration-accent decoration-2">{hits[i]}</mark>}
    </span>
  ))
}

export function SearchPage() {
  const docs = useLoaderData() as SearchDoc[]
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const org = ORGS.find((o) => o.id === params.get('org'))?.id ?? ''
  const [limit, setLimit] = useState(PAGE)
  const update = (key: 'q' | 'org', value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setLimit(PAGE)
    setParams(next, { replace: true, preventScrollReset: true })
  }
  const wanted = useDeferredValue(query)
  const terms = toTerms(wanted)
  const results = search(docs, wanted, org)

  return (
    <>
      <PageTitle documentTitle="Search">Search</PageTitle>
      <form role="search" className="mt-6 flex flex-wrap gap-4" onSubmit={(e) => e.preventDefault()}>
        <div className="min-w-0 flex-[1_1_20rem]">
          <label htmlFor="search-text" className="font-medium">
            Search all content
          </label>
          <input
            id="search-text"
            data-autofocus
            type="search"
            autoComplete="off"
            value={query}
            onChange={(e) => update('q', e.target.value)}
            className="mt-1 block w-full rounded-md border border-control bg-page px-3 py-2"
          />
        </div>
        <div className="flex-[0_1_14rem]">
          <label htmlFor="search-org" className="font-medium">
            Organisation type
          </label>
          <select
            id="search-org"
            value={org}
            onChange={(e) => update('org', e.target.value)}
            className="mt-1 block w-full rounded-md border border-control bg-page px-3 py-2"
          >
            <option value="">All types</option>
            {ORGS.map((o) => (
              <option key={o.id} value={o.id}>
                {o.name}
              </option>
            ))}
          </select>
        </div>
      </form>
      <p role="status" className="mt-4 text-muted">
        {terms.length === 0
          ? 'Type a word, such as contract, bench or time zones.'
          : results.length === 0
            ? 'Nothing found. Try fewer or simpler words, or choose all types.'
            : `${results.length} ${results.length === 1 ? 'result' : 'results'}`}
      </p>
      {results.length > 0 && (
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {results.slice(0, limit).map((d) => (
            <li key={`${d.url} ${d.title}`} className="py-4">
              <h2 className="font-semibold">
                <Link className="link" to={d.url}>
                  {d.title}
                </Link>
              </h2>
              <p className="text-sm text-muted">{d.place}</p>
              <p className="mt-1 max-w-3xl">
                <Marked text={snippet(d.text, wanted)} terms={terms} />
              </p>
            </li>
          ))}
        </ul>
      )}
      {results.length > limit && (
        <button
          type="button"
          onClick={() => setLimit(limit + PAGE)}
          className="mt-6 rounded-md border border-control px-4 py-2 text-sm font-medium hover:bg-surface"
        >
          Show more results
        </button>
      )}
    </>
  )
}
