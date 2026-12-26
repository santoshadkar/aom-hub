import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { getSource } from '@/lib/content'

export function PageTitle({ children, documentTitle }: { children: ReactNode; documentTitle: string }) {
  return (
    <>
      <title>{`${documentTitle} | AOM Hub`}</title>
      <h1 tabIndex={-1} className="max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl">
        {children}
      </h1>
    </>
  )
}

/** The two-minute version of a page. Everything below it is detail. */
export function ExecSummary({ paragraphs, children }: { paragraphs: string[]; children?: ReactNode }) {
  return (
    <section aria-labelledby="summary" className="mt-8 rounded-lg bg-tint p-6 sm:p-8">
      <h2 id="summary" className="text-lg font-bold text-accent">
        In two minutes
      </h2>
      <div className={children ? 'mt-3 grid gap-8 lg:grid-cols-[3fr_2fr]' : 'mt-3'}>
        <div className="max-w-prose space-y-3">
          {paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        {children}
      </div>
    </section>
  )
}

export type TocItem = { id: string; label: string }

export function WithContents({ items, children }: { items: TocItem[]; children: ReactNode }) {
  return (
    <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[13rem_minmax(0,1fr)]">
      <nav aria-label="On this page" className="hidden lg:block">
        <div className="sticky top-24">
          <p className="text-sm font-bold">On this page</p>
          <ul className="mt-3 space-y-2 border-l border-line">
            {items.map((i) => (
              <li key={i.id}>
                <Link to={`#${i.id}`} className="-ml-px block border-l border-transparent pl-4 text-sm text-muted hover:border-accent hover:text-ink">
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <div className="space-y-14">{children}</div>
    </div>
  )
}

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="text-2xl font-bold tracking-tight">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  )
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="max-w-prose list-disc space-y-2 pl-5 marker:text-accent">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  )
}

/** Term on the left, explanation on the right; stacks on small screens. */
export function DefinitionRows({ items }: { items: { term: string; detail: ReactNode }[] }) {
  return (
    <dl className="divide-y divide-line border-y border-line">
      {items.map((i) => (
        <div key={i.term} className="grid gap-x-8 gap-y-1 py-4 md:grid-cols-[2fr_3fr]">
          <dt className="font-semibold">{i.term}</dt>
          <dd className="max-w-prose text-muted">{i.detail}</dd>
        </div>
      ))}
    </dl>
  )
}

/** The first cell of each row is its heading. Scrolls sideways on small screens. */
export function DataTable({ caption, columns, rows }: { caption: string; columns: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto" tabIndex={0} role="group" aria-label={caption}>
      <table className="w-full min-w-[36rem] border-collapse text-left">
        <caption className="pb-3 text-left text-muted">
          <span className="sticky left-0 block max-w-[calc(100vw-2rem)]">{caption}</span>
        </caption>
        <thead>
          <tr className="border-b-2 border-accent">
            {columns.map((c) => (
              <th key={c} scope="col" className="py-2 pr-6 font-semibold">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([head, ...cells]) => (
            <tr key={head} className="border-b border-line align-top">
              <th scope="row" className="py-3 pr-6 font-semibold">
                {head}
              </th>
              {cells.map((cell, i) => (
                <td key={i} className="py-3 pr-6">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Each source with its version or date and the day it was last checked. */
export function SourceLines({ ids }: { ids: string[] }) {
  return (
    <ul className="space-y-3">
      {ids.map((id) => {
        const s = getSource(id)
        return (
          s && (
            <li key={id}>
              <a className="link font-medium" href={s.url} rel="noreferrer">
                {s.title}
              </a>
              <span className="block text-sm text-muted">
                {s.publisher}. {s.versionOrDate}. Last verified {s.lastVerified}.
              </span>
              <span className="block max-w-prose text-sm">{s.usedFor}</span>
            </li>
          )
        )
      })}
    </ul>
  )
}

/** Lists what each outside source supports, and says plainly that everything else is opinion. */
export function SourceList({ ids }: { ids: string[] }) {
  if (ids.length === 0)
    return <p className="max-w-prose">No outside source is cited here. The content is our own professional opinion.</p>
  return (
    <>
    <p className="mb-4 max-w-prose">
      Terms and definitions come from the sources below. Recommendations, examples and measures are our own
      professional opinion.
    </p>
    <SourceLines ids={ids} />
    </>
  )
}
