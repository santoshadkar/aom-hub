import { useLoaderData } from 'react-router'
import { useOrg } from '@/components/OrgLayout'
import { SourceList } from '@/components/SourceList'
import { BulletList, DefinitionRows, ExecSummary, PageTitle, Section, WithContents } from '@/components/ui'
import { SHARED_METRICS } from '@/lib/pageContent'
import { getSource } from '@/lib/sources'
import type { Metric, MetricCategory, OrgMetrics, SharedMetric } from '@/schema'

const CATEGORIES: { id: MetricCategory; label: string }[] = [
  { id: 'outcome', label: 'Outcome' },
  { id: 'flow', label: 'Flow' },
  { id: 'quality', label: 'Quality' },
  { id: 'delivery', label: 'Delivery' },
  { id: 'team-health', label: 'Team health' },
]

function MetricDetail({ metric, note }: { metric: Metric | SharedMetric; note?: string }) {
  return (
    <>
      <span className="block text-ink">{metric.definition}</span>
      <span className="mt-2 block">
        <strong className="text-ink">How to measure:</strong> {metric.howToMeasure}
      </span>
      <span className="mt-1 block">
        <strong className="text-ink">Watch out:</strong> {metric.watchOut}
      </span>
      {note && (
        <span className="mt-1 block">
          <strong className="text-ink">Used here:</strong> {note}
        </span>
      )}
      {'sourceId' in metric && (
        <span className="mt-1 block text-sm">Definition from {getSource(metric.sourceId)?.title}.</span>
      )}
    </>
  )
}

export function MetricsPage() {
  const data = useLoaderData() as OrgMetrics
  const org = useOrg()
  const all: (Metric | SharedMetric)[] = [...data.metrics, ...SHARED_METRICS]
  const notes = new Map(data.sharedNotes.map((n) => [n.metricId, n.note]))

  return (
    <article>
      <PageTitle documentTitle={`Metrics, ${org.shortName}`}>{data.title}</PageTitle>
      <ExecSummary paragraphs={data.execSummary} />
      <WithContents
        items={[
          { id: 'start', label: 'Where to start' },
          ...CATEGORIES.map((c) => ({ id: c.id, label: c.label })),
          { id: 'rules', label: 'Rules of use' },
          { id: 'sources', label: 'Sources' },
        ]}
      >
        <Section id="start" title="Where to start">
          <p className="mb-4 max-w-prose">
            Begin with these {data.startWith.length}. Add another only when a real question needs it.
          </p>
          <DefinitionRows
            items={data.startWith.map((s) => ({
              term: all.find((m) => m.id === s.metricId)?.name ?? s.metricId,
              detail: s.why,
            }))}
          />
        </Section>
        {CATEGORIES.map((c) => (
          <Section key={c.id} id={c.id} title={c.label}>
            <DefinitionRows
              items={all
                .filter((m) => m.category === c.id)
                .map((m) => ({ term: m.name, detail: <MetricDetail metric={m} note={notes.get(m.id)} /> }))}
            />
          </Section>
        ))}
        <Section id="rules" title="Rules of use">
          <p className="mb-4 max-w-prose font-semibold">
            Metrics are here to improve the system. They must never rank people or compare teams.
          </p>
          <BulletList items={data.rules} />
        </Section>
        <Section id="sources" title="Sources">
          <SourceList ids={data.sourceIds} />
        </Section>
      </WithContents>
    </article>
  )
}
