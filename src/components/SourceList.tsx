import { getSource } from '@/lib/sources'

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
