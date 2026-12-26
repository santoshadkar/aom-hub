import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { ComparisonTable } from '@/components/ComparisonTable'
import { accentStyle } from '@/components/Layout'
import { PageTitle } from '@/components/ui'
import { COMPARISON, HYBRIDS } from '@/lib/comparison'
import { getOrg, HOME, ORGS } from '@/lib/content'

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
      </section>

      <section aria-labelledby="builder" className="mt-16">
        <h2 id="builder" className="text-2xl font-bold tracking-tight">
          {HOME.builderHeading}
        </h2>
        <p className="mt-2 max-w-prose text-muted">{HOME.builderText}</p>
        <Link to="/builder" className="mt-5 inline-block rounded-md bg-accent px-5 py-2.5 font-semibold text-page hover:opacity-90">
          Open the Builder
        </Link>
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

      <section aria-labelledby="comparison" className="mt-16">
        <h2 id="comparison" className="text-2xl font-bold tracking-tight">
          {COMPARISON.heading}
        </h2>
        <p className="mt-2 mb-6 max-w-prose text-muted">{COMPARISON.intro}</p>
        <ComparisonTable />
        <p className="mt-4">
          <Link className="link" to="/compare">
            Compare any component for all three types
          </Link>
        </p>
      </section>

      <section aria-labelledby="hybrids" className="mt-16">
        <h2 id="hybrids" className="text-2xl font-bold tracking-tight">
          {HOME.hybridHeading}
        </h2>
        <p className="mt-2 max-w-prose text-muted">{HOME.hybridNote}</p>
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {HYBRIDS.map((h) => (
            <li key={h.id} className="grid gap-x-8 gap-y-1 py-5 md:grid-cols-[2fr_3fr]">
              <div>
                <Link className="link font-semibold" to={`/compare#${h.id}`}>
                  {h.name}
                </Link>
                <p className="text-sm text-muted">Start with {getOrg(h.startWith)?.name}</p>
              </div>
              <p className="max-w-prose">{h.situation}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
