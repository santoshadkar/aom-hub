import { useLoaderData } from 'react-router'
import { useOrg } from '@/components/OrgLayout'
import { SourceList } from '@/components/SourceList'
import { BulletList, ExecSummary, PageTitle, Section, WithContents } from '@/components/ui'
import type { Cadence, CadenceLevel } from '@/schema'

const LEVELS: { id: CadenceLevel; label: string }[] = [
  { id: 'team', label: 'Team' },
  { id: 'group', label: 'Across teams' },
  { id: 'leadership', label: 'Leadership' },
]
type Event = Cadence['events'][number]

/** Rows are events, columns are weeks or days. */
function CalendarGrid(props: {
  label: string
  columnName: string
  count: number
  events: Event[]
  occurs: (e: Event) => number[]
}) {
  const columns = Array.from({ length: props.count }, (_, i) => i + 1)
  return (
    <div className="relative overflow-x-auto rounded-lg border border-line" tabIndex={0} role="group" aria-label={props.label}>
      <table className="w-full min-w-[44rem] table-fixed border-collapse text-left text-sm">
        <caption className="sr-only">{props.label}</caption>
        <thead>
          <tr className="border-b-2 border-accent">
            <th scope="col" className="sticky left-0 w-44 bg-page p-3 font-semibold sm:w-60">
              Event
            </th>
            {columns.map((c) => (
              <th key={c} scope="col" className="py-3 text-center font-semibold tabular-nums">
                <span className="sr-only">{props.columnName} </span>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        {LEVELS.map((level) => {
          const events = props.events.filter((e) => e.level === level.id)
          if (events.length === 0) return null
          return (
            <tbody key={level.id}>
              <tr className="border-b border-line bg-tint">
                <th scope="rowgroup" colSpan={props.count + 1} className="px-3 py-1.5 font-semibold text-accent">
                  <span className="sticky left-3">{level.label}</span>
                </th>
              </tr>
              {events.map((e) => (
                <tr key={e.id} className="border-b border-line last:border-b-0">
                  <th scope="row" className="sticky left-0 bg-page p-3 font-medium">
                    {e.name}
                  </th>
                  {columns.map((c) => (
                    <td key={c} className="px-0.5 last:pr-2">
                      {props.occurs(e).includes(c) && (
                        <span className="block h-5 rounded-sm bg-accent forced-color-adjust-none">
                          <span className="sr-only">Yes</span>
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          )
        })}
      </table>
    </div>
  )
}

export function CadencePage() {
  const cadence = useLoaderData() as Cadence
  const org = useOrg()
  return (
    <article>
      <PageTitle documentTitle={`Cadence, ${org.shortName}`}>{cadence.title}</PageTitle>
      <ExecSummary paragraphs={cadence.execSummary} />
      <WithContents
        items={[
          { id: 'quarter', label: 'A typical quarter' },
          { id: 'cycle', label: 'A typical two weeks' },
          { id: 'events', label: 'What each event is for' },
          { id: 'notes', label: 'Before you use it' },
          { id: 'sources', label: 'Sources' },
        ]}
      >
        <Section id="quarter" title="A typical quarter">
          <p className="mb-4 max-w-prose">
            Thirteen weeks. A recommended starting point to adapt, not a rule. The two-week cycle that starts in week 13
            ends in the next quarter.
          </p>
          <CalendarGrid
            label="Events by week of the quarter"
            columnName="Week"
            count={13}
            events={cadence.events}
            occurs={(e) => e.weeks}
          />
        </Section>
        <Section id="cycle" title="A typical two weeks">
          <p className="mb-4 max-w-prose">Ten working days. Events that happen less often are left out.</p>
          <CalendarGrid
            label="Events by working day of a two-week cycle"
            columnName="Day"
            count={10}
            events={cadence.events.filter((e) => e.cycleDays)}
            occurs={(e) => e.cycleDays ?? []}
          />
        </Section>
        <Section id="events" title="What each event is for">
          <div className="space-y-10">
            {LEVELS.map((level) => (
              <section key={level.id} aria-labelledby={`level-${level.id}`}>
                <h3 id={`level-${level.id}`} className="text-lg font-bold text-accent">
                  {level.label}
                </h3>
                <ul className="mt-3 divide-y divide-line border-y border-line">
                  {cadence.events
                    .filter((e) => e.level === level.id)
                    .map((e) => (
                      <li key={e.id} className="grid gap-x-8 gap-y-2 py-4 md:grid-cols-[2fr_3fr]">
                        <div>
                          <h4 className="font-semibold">{e.name}</h4>
                          <p className="text-sm text-muted">
                            {e.rhythm}. {e.length}.
                          </p>
                        </div>
                        <div className="max-w-prose">
                          <p>{e.purpose}</p>
                          <p className="mt-2 text-sm">
                            <strong>Who:</strong> {e.who}
                          </p>
                          <p className="text-sm">
                            <strong>Result:</strong> {e.output}
                          </p>
                        </div>
                      </li>
                    ))}
                </ul>
              </section>
            ))}
          </div>
        </Section>
        <Section id="notes" title="Before you use it">
          <BulletList items={cadence.notes} />
        </Section>
        <Section id="sources" title="Sources">
          <SourceList ids={cadence.sourceIds} />
        </Section>
      </WithContents>
    </article>
  )
}
