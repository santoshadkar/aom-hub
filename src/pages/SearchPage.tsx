import { Suspense, use, useDeferredValue, useEffect, useRef, useState } from 'react'
import { Link, useLoaderData, useSearchParams } from 'react-router'
import { PageTitle } from '@/components/ui'
import { ORGS } from '@/lib/content'
import { search, snippet, termPattern, toTerms, type SearchDoc } from '@/lib/search'

const PAGE = 25
/** Milliseconds without typing before the address changes. */
const PAUSE = 300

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

function Results({ index, query, org, limit, onMore }: {
  index: Promise<SearchDoc[]>
  query: string
  org: string
  limit: number
  onMore: () => void
}) {
  const docs = use(index)
  const terms = toTerms(query)
  const results = search(docs, query, org)
  return (
    <>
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
                <Marked text={snippet(d.text, query)} terms={terms} />
              </p>
            </li>
          ))}
        </ul>
      )}
      {results.length > limit && (
        <button
          type="button"
          onClick={onMore}
          className="mt-6 rounded-md border border-control px-4 py-2 text-sm font-medium hover:bg-surface"
        >
          Show more results
        </button>
      )}
    </>
  )
}

export function SearchPage() {
  const { index } = useLoaderData() as { index: Promise<SearchDoc[]> }
  const [params, setParams] = useSearchParams()
  const inAddress = params.get('q') ?? ''
  const org = ORGS.find((o) => o.id === params.get('org'))?.id ?? ''
  const [limit, setLimit] = useState(PAGE)

  // The field keeps its own text. If it showed the address, which changes a moment later, fast typing would lose letters.
  const [text, setText] = useState(inAddress)
  const sent = useRef(inAddress)
  const timer = useRef(0)
  const updateAddress = (q: string, type: string) => {
    window.clearTimeout(timer.current)
    sent.current = q
    setParams({ ...(q && { q }), ...(type && { org: type }) }, { replace: true, preventScrollReset: true })
  }
  const flush = () => {
    if (text !== inAddress) updateAddress(text, org)
  }
  useEffect(() => {
    // Somebody followed a link to another search.
    if (inAddress !== sent.current) {
      sent.current = inAddress
      setText(inAddress)
    }
  }, [inAddress])
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const wanted = useDeferredValue(text)

  return (
    <>
      <PageTitle documentTitle="Search">Search</PageTitle>
      <form role="search" className="mt-6 flex flex-wrap gap-4" onSubmit={(e) => {
          e.preventDefault()
          flush()
        }}>
        <div className="min-w-0 flex-[1_1_20rem]">
          <label htmlFor="search-text" className="font-medium">
            Search all content
          </label>
          <input
            id="search-text"
            data-autofocus
            type="search"
            autoComplete="off"
            value={text}
            onChange={(e) => {
              const q = e.target.value
              setText(q)
              setLimit(PAGE)
              window.clearTimeout(timer.current)
              timer.current = window.setTimeout(() => updateAddress(q, org), PAUSE)
            }}
            // Before a result opens, so that Back returns to the same search.
            onBlur={flush}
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
            onChange={(e) => {
              setLimit(PAGE)
              updateAddress(text, e.target.value)
            }}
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
      {/* The form works at once. The index is large, so it arrives a little later on a slow connection.
          The tall placeholder keeps the footer from jumping. */}
      <Suspense fallback={<p role="status" data-loading className="mt-4 min-h-dvh text-muted">Loading the content to search</p>}>
        <Results index={index} query={wanted} org={org} limit={limit} onMore={() => setLimit(limit + PAGE)} />
      </Suspense>
    </>
  )
}
