import { PageTitle } from '@/components/ui'
import { SOURCES } from '@/lib/sources'

export function SourcesPage() {
  return (
    <>
      <PageTitle documentTitle="Sources">Sources</PageTitle>
      <p className="mt-4 max-w-prose text-muted">
        Every outside source used in this portal, what it supports and when it was last checked.
      </p>
      <ul className="mt-8 divide-y divide-line border-y border-line">
        {SOURCES.map((s) => (
          <li key={s.id} className="grid gap-x-8 gap-y-2 py-6 md:grid-cols-[2fr_3fr]">
            <div>
              <a className="link font-semibold" href={s.url} rel="noreferrer">
                {s.title}
              </a>
              <p className="text-sm text-muted">{s.publisher}</p>
            </div>
            <div className="max-w-prose">
              <p>{s.usedFor}</p>
              <p className="mt-2 text-sm text-muted">
                Version: {s.versionOrDate}. Last verified: {s.lastVerified}.
              </p>
              <p className="text-sm text-muted">Licence: {s.licence}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
