import { Link, useLoaderData } from 'react-router'
import { useOrg } from '@/components/OrgLayout'
import { BulletList, ExecSummary, PageTitle, Section, WithContents } from '@/components/ui'
import { getComponentDef, isComponentWritten } from '@/lib/content'
import type { RiskPage } from '@/schema'

function RelatedComponents({ org, ids }: { org: string; ids: string[] }) {
  return (
    <p className="mt-3 text-sm">
      <strong>Related components:</strong>{' '}
      {ids.map((id, i) => (
        <span key={id}>
          {i > 0 && ', '}
          {isComponentWritten(org, id) ? (
            <Link className="link" to={`/${org}/components/${id}`}>
              {getComponentDef(id)?.name}
            </Link>
          ) : (
            getComponentDef(id)?.name
          )}
        </span>
      ))}
    </p>
  )
}

function Facts({ items }: { items: [label: string, value: string][] }) {
  return (
    <dl className="mt-3 grid gap-x-8 gap-y-3 md:grid-cols-2">
      {items.map(([label, value]) => (
        <div key={label}>
          <dt className="text-sm font-bold">{label}</dt>
          <dd className="max-w-prose text-muted">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function RisksPage() {
  const page = useLoaderData() as RiskPage
  const org = useOrg()
  return (
    <article>
      <PageTitle documentTitle={`Anti-patterns and risks, ${org.shortName}`}>{page.title}</PageTitle>
      <ExecSummary paragraphs={page.execSummary} />
      <WithContents
        items={[
          { id: 'patterns', label: 'Anti-patterns' },
          { id: 'risks', label: 'Risks to watch' },
          { id: 'notes', label: 'Using this page' },
        ]}
      >
        <Section id="patterns" title="Anti-patterns">
          <p className="max-w-prose">
            Habits that seem reasonable and work against the model. These cross several components. Each component page
            lists its own.
          </p>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {page.antiPatterns.map((a) => (
              <li key={a.name} className="py-6">
                <h3 className="text-lg font-bold">{a.name}</h3>
                <p className="mt-1 max-w-prose">{a.looksLike}</p>
                <Facts
                  items={[
                    ['Why it happens', a.whyItHappens],
                    ['First step', a.firstStep],
                  ]}
                />
                <RelatedComponents org={org.id} ids={a.componentIds} />
              </li>
            ))}
          </ul>
        </Section>
        <Section id="risks" title="Risks to watch">
          <p className="max-w-prose">
            Typical risks for this type of organisation. Judge the likelihood and effect of each one for yourself, and
            record them in the{' '}
            <Link className="link" to={`/${org.id}/components/risk-compliance-quality#templates`}>
              risk register template
            </Link>
            .
          </p>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {page.risks.map((r) => (
              <li key={r.name} className="py-6">
                <h3 className="text-lg font-bold">{r.name}</h3>
                <Facts
                  items={[
                    ['Cause', r.cause],
                    ['Effect', r.effect],
                    ['Early sign', r.earlySign],
                    ['Response', r.response],
                  ]}
                />
                <p className="mt-3 text-sm">
                  <strong>Suggested owner:</strong> {r.owner}
                </p>
                <RelatedComponents org={org.id} ids={r.componentIds} />
              </li>
            ))}
          </ul>
        </Section>
        <Section id="notes" title="Using this page">
          <BulletList items={page.notes} />
          <p className="mt-4 max-w-prose text-muted">
            No outside source is cited here. The content is our own professional opinion.
          </p>
        </Section>
      </WithContents>
    </article>
  )
}
