import { Link } from 'react-router'
import { accentStyle } from '@/components/Layout'
import { PageTitle } from '@/components/ui'
import { buildKey, EMPTY_BUILD, isBuild, isBuildEmpty } from '@/lib/builder'
import { HOME, ORGS } from '@/lib/content'
import { readStored } from '@/lib/storage'

/** Where the shared "Builder" link leads: choose the type first. */
export function BuilderStartPage() {
  return (
    <>
      <PageTitle documentTitle="AOM Builder">{HOME.builderHeading}</PageTitle>
      <p className="mt-5 max-w-2xl text-lg text-muted">{HOME.builderText}</p>
      <h2 className="mt-12 text-2xl font-bold tracking-tight">{HOME.selectorHeading}</h2>
      <ul className="mt-6 grid gap-4 md:grid-cols-3">
        {ORGS.map((org) => {
          const started = !isBuildEmpty(readStored(buildKey(org.id), isBuild, EMPTY_BUILD))
          return (
            <li key={org.id} className="accent-scope" style={accentStyle(org)}>
              <Link to={`/${org.id}/builder`} className="flex h-full flex-col rounded-lg bg-tint p-6 ring-accent hover:ring-2">
                <span className="text-xl font-bold text-accent">{org.name}</span>
                <span className="mt-3">{org.chooseIf}</span>
                <span className="mt-4 font-semibold">{started ? 'Continue your draft' : 'Start'}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </>
  )
}
