import { Link, useLoaderData } from 'react-router'
import { useOrg } from '@/components/OrgLayout'
import { TeamDiagram } from '@/components/TeamDiagram'
import { TemplateCard } from '@/components/TemplateCard'
import { ValueStreamTimeline } from '@/components/ValueStreamTimeline'
import { SourceList } from '@/components/SourceList'
import { BulletList, DataTable, DefinitionRows, ExecSummary, PageTitle, Section, WithContents, type TocItem } from '@/components/ui'
import { getComponentDef } from '@/lib/content'
import { getTemplate } from '@/lib/templates'
import type { ComponentContent } from '@/schema'

const SECTIONS = [
  { id: 'purpose', label: 'Purpose' },
  { id: 'questions', label: 'Key design questions' },
  { id: 'options', label: 'Design options' },
  { id: 'default', label: 'Recommended default' },
  { id: 'steps', label: 'How to define it' },
  { id: 'reference', label: 'Reference tables' },
  { id: 'inputs-outputs', label: 'Inputs and outputs' },
  { id: 'owner', label: 'Owner' },
  { id: 'templates', label: 'Templates' },
  { id: 'example', label: 'Illustrative example' },
  { id: 'anti-patterns', label: 'Anti-patterns' },
  { id: 'measures', label: 'Measures of success' },
  { id: 'sources', label: 'Sources' },
] as const
type SectionId = (typeof SECTIONS)[number]['id']
/** Search links to the same ids: see src/lib/search.ts. */
const tableId = (i: number) => `reference-${i + 1}`
const title = (id: SectionId) => SECTIONS.find((s) => s.id === id)!.label

export function ComponentPage() {
  const c = useLoaderData() as ComponentContent
  const org = useOrg()
  const def = getComponentDef(c.componentId)
  if (!def) throw new Error(`No component definition for ${c.componentId}`)

  return (
    <article>
      <PageTitle documentTitle={`${def.name}, ${org.shortName}`}>{def.name}</PageTitle>
      <p className="mt-3 text-muted">
        {org.name}.{' '}
        <Link className="link" to={`/compare/${def.id}`}>
          Compare with the other types
        </Link>
      </p>

      <ExecSummary paragraphs={c.execSummary}>
        <dl className="space-y-4 lg:border-l lg:border-accent/30 lg:pl-8">
          <div>
            <dt className="text-sm font-bold">Our recommendation</dt>
            <dd>{c.recommendedDefault.choice}</dd>
          </div>
          <div>
            <dt className="text-sm font-bold">Accountable</dt>
            <dd>{c.owner.accountable}</dd>
          </div>
        </dl>
      </ExecSummary>

      <WithContents
        items={SECTIONS.flatMap((s): TocItem[] => {
          if (s.id !== 'reference') return [{ ...s }]
          return (c.referenceTables ?? []).map((t, i) => ({ id: tableId(i), label: t.title }))
        })}
      >
        <Section id="purpose" title={title('purpose')}>
          <p className="max-w-prose">{c.purpose}</p>
        </Section>

        <Section id="questions" title={title('questions')}>
          <DefinitionRows items={c.designQuestions.map((q) => ({ term: q.question, detail: q.whyItMatters }))} />
        </Section>

        <Section id="options" title={title('options')}>
          <ul className="space-y-10">
            {c.options.map((o) => (
              <li key={o.name}>
                <h3 className="text-lg font-bold">{o.name}</h3>
                <p className="mt-1 max-w-prose">{o.description}</p>
                <div className="mt-4 grid gap-6 md:grid-cols-2">
                  <div>
                    <h4 className="mb-2 text-sm font-bold">Advantages</h4>
                    <BulletList items={o.pros} />
                  </div>
                  <div>
                    <h4 className="mb-2 text-sm font-bold">Trade-offs</h4>
                    <BulletList items={o.cons} />
                  </div>
                </div>
                <p className="mt-4 max-w-prose">
                  <strong>Best when:</strong> {o.bestWhen}
                </p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="default" title={title('default')}>
          <div className="max-w-prose space-y-4">
            <p className="text-lg font-semibold">{c.recommendedDefault.choice}</p>
            <p>{c.recommendedDefault.why}</p>
            <h3 className="font-bold">What would change this recommendation</h3>
            <BulletList items={c.recommendedDefault.changeIf} />
          </div>
          {c.regulatedNote && (
            <p className="mt-6 max-w-prose rounded-lg bg-surface p-5">
              <strong>If you are regulated.</strong> {c.regulatedNote}
            </p>
          )}
          {c.regionalNote && (
            <p className="mt-4 max-w-prose rounded-lg bg-surface p-5">
              <strong>If you are in {c.regionalNote.region}.</strong> {c.regionalNote.note}
            </p>
          )}
        </Section>

        <Section id="steps" title={title('steps')}>
          <ol className="max-w-prose space-y-5">
            {c.steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[2rem_1fr]">
                <span className="font-bold text-accent tabular-nums" aria-hidden>
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-bold">{s.title}</h3>
                  <p className="text-muted">{s.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        {c.referenceTables?.map((t, i) => (
          <Section key={t.title} id={tableId(i)} title={t.title}>
            <DataTable {...t} />
          </Section>
        ))}

        <Section id="inputs-outputs" title={title('inputs-outputs')}>
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-3 font-bold">Inputs</h3>
              <BulletList items={c.inputs} />
            </div>
            <div>
              <h3 className="mb-3 font-bold">Outputs</h3>
              <BulletList items={c.outputs} />
            </div>
          </div>
        </Section>

        <Section id="owner" title={title('owner')}>
          <DefinitionRows
            items={[
              { term: 'Accountable', detail: c.owner.accountable },
              { term: 'Supported by', detail: c.owner.supportedBy.join(', ') },
            ]}
          />
          <p className="mt-4 max-w-prose">{c.owner.note}</p>
        </Section>

        <Section id="templates" title={title('templates')}>
          <div className="space-y-4">
            {c.templateIds.map((id) => {
              const t = getTemplate(id)
              return t && <TemplateCard key={`${org.id}-${id}`} template={t} org={org.id} />
            })}
          </div>
        </Section>

        <Section id="example" title={title('example')}>
          <h3 className="text-lg font-bold">{c.example.title}</h3>
          <p className="mt-1 text-sm text-muted">Invented to show the idea. It does not describe a real organisation.</p>
          <div className="mt-4 max-w-prose space-y-4">
            <p>{c.example.context}</p>
            {c.example.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {c.example.diagram && <TeamDiagram diagram={c.example.diagram} />}
          {c.example.valueStream && <ValueStreamTimeline stream={c.example.valueStream} />}
        </Section>

        <Section id="anti-patterns" title={title('anti-patterns')}>
          <DefinitionRows
            items={c.antiPatterns.map((a) => ({
              term: a.name,
              detail: (
                <>
                  <span className="block">{a.signal}</span>
                  <span className="mt-2 block text-ink">
                    <strong>Try this:</strong> {a.response}
                  </span>
                </>
              ),
            }))}
          />
        </Section>

        <Section id="measures" title={title('measures')}>
          <p className="mb-4 max-w-prose">Use these to improve the system. Never use them to rank people or teams.</p>
          <DefinitionRows
            items={c.measures.map((m) => ({
              term: m.name,
              detail: (
                <>
                  <span className="block text-ink">{m.definition}</span>
                  <span className="mt-2 block">{m.readingIt}</span>
                </>
              ),
            }))}
          />
        </Section>

        <Section id="sources" title={title('sources')}>
          <SourceList ids={c.sourceIds} />
        </Section>
      </WithContents>
    </article>
  )
}
