import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { accentStyle } from '@/components/Layout'
import { PageTitle } from '@/components/ui'
import { HOME, ORGS } from '@/lib/content'

export function HomePage() {
  return (
    <>
      <PageTitle documentTitle="Home">{HOME.title}</PageTitle>
      <p className="mt-5 max-w-2xl text-lg text-muted">{HOME.lead}</p>

      <section aria-labelledby="selector" className="mt-12">
        <h2 id="selector" className="text-2xl font-bold tracking-tight">
          {HOME.selectorHeading}
        </h2>
        <p className="mt-2 max-w-prose text-muted">{HOME.selectorIntro}</p>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {ORGS.map((org) => (
            <li key={org.id} className="accent-scope" style={accentStyle(org)}>
              <Link
                to={`/${org.id}/overview`}
                className="group flex h-full flex-col rounded-lg bg-tint p-6 ring-accent hover:ring-2"
              >
                <span className="flex items-start justify-between gap-3 text-xl font-bold text-accent">
                  {org.name}
                  <ArrowRight size={20} aria-hidden className="mt-1 shrink-0" />
                </span>
                <span className="mt-3">{org.chooseIf}</span>
                <span className="mt-3 text-sm text-muted">{org.tagline}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-prose text-muted">{HOME.hybridNote}</p>
      </section>

      <section aria-labelledby="definition" className="mt-16">
        <h2 id="definition" className="text-2xl font-bold tracking-tight">
          {HOME.definitionHeading}
        </h2>
        <div className="mt-4 max-w-prose space-y-4">
          {HOME.definition.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>
    </>
  )
}
