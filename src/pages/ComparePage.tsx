import type { ReactNode } from 'react'
import { Link, useLoaderData, useNavigate } from 'react-router'
import { ComparisonTable } from '@/components/ComparisonTable'
import { HybridCase } from '@/components/HybridCase'
import { accentStyle } from '@/components/Layout'
import { BulletList, PageTitle } from '@/components/ui'
import { COMPARISON, HYBRIDS } from '@/lib/comparison'
import { COMPONENTS, getComponentDef, HOME, ORGS } from '@/lib/content'
import type { ComponentContent } from '@/schema'

/** What Compare shows for each organisation. The full page has more. */
const ROWS: { title: string; render: (c: ComponentContent) => ReactNode }[] = [
  { title: 'In two minutes', render: (c) => c.execSummary.map((p) => <p key={p}>{p}</p>) },
  {
    title: 'Our recommendation',
    render: (c) => (
      <>
        <p className="font-semibold">{c.recommendedDefault.choice}</p>
        <p className="text-muted">{c.recommendedDefault.why}</p>
      </>
    ),
  },
  { title: 'What would change it', render: (c) => <BulletList items={c.recommendedDefault.changeIf} /> },
  { title: 'Accountable', render: (c) => <p>{c.owner.accountable}</p> },
  { title: 'Questions to answer', render: (c) => <BulletList items={c.designQuestions.map((q) => q.question)} /> },
  {
    title: 'Options',
    render: (c) =>
      c.options.map((o) => (
        <p key={o.name}>
          <strong>{o.name}.</strong> <span className="text-muted">{o.description}</span>
        </p>
      )),
  },
  {
    title: 'Steps',
    render: (c) => (
      <ol className="list-decimal space-y-1 pl-5 marker:text-accent">
        {c.steps.map((s) => (
          <li key={s.title}>{s.title}</li>
        ))}
      </ol>
    ),
  },
  {
    title: 'Anti-patterns',
    render: (c) =>
      c.antiPatterns.map((a) => (
        <p key={a.name}>
          <strong>{a.name}.</strong> <span className="text-muted">{a.signal}</span>
        </p>
      )),
  },
  {
    title: 'Measures',
    render: (c) =>
      c.measures.map((m) => (
        <p key={m.name}>
          <strong>{m.name}.</strong> <span className="text-muted">{m.definition}</span>
        </p>
      )),
  },
]

function Picker({ value }: { value: string }) {
  const navigate = useNavigate()
  return (
    <div className="mt-6">
      <label htmlFor="compare-component" className="font-medium">
        Component to compare
      </label>
      <select
        id="compare-component"
        value={value}
        onChange={(e) => navigate(`/compare/${e.target.value}`)}
        className="mt-1 block w-full max-w-md rounded-md border border-control bg-page px-3 py-2"
      >
        {COMPONENTS.map((c) => (
          <option key={c.id} value={c.id}>
            {c.order}. {c.name}
          </option>
        ))}
      </select>
    </div>
  )
}

export function CompareComponentPage() {
  const contents = useLoaderData() as ComponentContent[]
  const def = getComponentDef(contents[0]?.componentId)!
  const columns = ORGS.map((org) => ({ org, content: contents.find((c) => c.orgId === org.id)! }))
  return (
    <>
      <PageTitle documentTitle={`Compare: ${def.name}`}>Compare: {def.name}</PageTitle>
      <p className="mt-3 max-w-prose text-muted">{def.summary}</p>
      <Picker value={def.id} />
      <p className="mt-4">
        <Link className="link" to="/compare">
          Back to the overall comparison
        </Link>
      </p>
      {ROWS.map((row, i) => (
        <section key={row.title} aria-labelledby={`row-${i}`} className="mt-12">
          <h2 id={`row-${i}`} className="text-2xl font-bold tracking-tight">
            {row.title}
          </h2>
          <div className="mt-4 grid gap-x-8 gap-y-8 lg:grid-cols-3">
            {columns.map(({ org, content }) => (
              <div key={org.id} className="accent-scope border-t-2 border-accent pt-3" style={accentStyle(org)}>
                <h3 className="mb-2 font-bold text-accent">{org.name}</h3>
                <div className="max-w-prose space-y-3">{row.render(content)}</div>
              </div>
            ))}
          </div>
        </section>
      ))}
      <section aria-labelledby="full" className="mt-14 border-t border-line pt-6">
        <h2 id="full" className="text-lg font-bold">
          Read the full page
        </h2>
        <ul className="mt-2 flex flex-wrap gap-x-8 gap-y-2">
          {ORGS.map((org) => (
            <li key={org.id}>
              <Link className="link" to={`/${org.id}/components/${def.id}`}>
                {def.name}, {org.shortName}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

export function ComparePage() {
  return (
    <>
      <PageTitle documentTitle="Compare">Compare the three organisation types</PageTitle>
      <p className="mt-5 max-w-2xl text-lg text-muted">{COMPARISON.intro}</p>

      <section aria-labelledby="overall" className="mt-12">
        <h2 id="overall" className="text-2xl font-bold tracking-tight">
          {COMPARISON.heading}
        </h2>
        <div className="mt-4">
          <ComparisonTable />
        </div>
      </section>

      <section aria-labelledby="components" className="mt-16">
        <h2 id="components" className="text-2xl font-bold tracking-tight">
          Compare one component
        </h2>
        <p className="mt-2 max-w-prose text-muted">See the advice for all three types next to each other.</p>
        <ul className="mt-6 grid gap-x-10 border-t border-line md:grid-cols-2">
          {COMPONENTS.map((c) => (
            <li key={c.id} className="border-b border-line py-3">
              <Link className="link font-semibold" to={`/compare/${c.id}`}>
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="hybrids" className="mt-16">
        <h2 id="hybrids" className="text-2xl font-bold tracking-tight">
          {HOME.hybridHeading}
        </h2>
        <p className="mt-2 mb-8 max-w-prose text-muted">{HOME.hybridNote}</p>
        {HYBRIDS.map((h) => (
          <HybridCase key={h.id} hybrid={h} />
        ))}
      </section>
    </>
  )
}
