import { useState } from 'react'
import { Link, useLoaderData } from 'react-router'
import { useOrg } from '@/components/OrgLayout'
import { SaveBar } from '@/components/SaveBar'
import { BulletList, DefinitionRows, ExecSummary, PageTitle, Section, WithContents } from '@/components/ui'
import { isScores, topGaps } from '@/lib/assessment'
import { COMPONENTS, getComponentDef } from '@/lib/content'
import { EMPTY_PLAN, isPlan, isWeeks, MAX_FOCUS, MAX_WEEKS, parseDate, schedule, type Plan, type Slot } from '@/lib/roadmap'
import { readStored } from '@/lib/storage'
import { useSaved } from '@/lib/useSaved'
import type { FocusActivities, Maturity, Roadmap } from '@/schema'

export type RoadmapData = { roadmap: Roadmap; focusActivities: FocusActivities; maturity: Maturity }

const FIELD = 'mt-1 block rounded-md border border-control bg-page px-3 py-2'
const weeksText = (n: number) => `${n} ${n === 1 ? 'week' : 'weeks'}`
const dateText = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
const slotText = (s: Slot) =>
  s.from && s.to ? `${dateText(s.from)} to ${dateText(s.to)}` : s.weeks === 1 ? `Week ${s.firstWeek}` : `Weeks ${s.firstWeek} to ${s.lastWeek}`

/** Keeps what the reader types, and passes on only whole numbers in range. */
function WeeksInput({ id, value, label, onChange }: { id: string; value: number; label: string; onChange: (n: number) => void }) {
  const [text, setText] = useState<string>()
  const invalid = text !== undefined && !isWeeks(Number(text))
  return (
    <div>
      <label htmlFor={id} className="font-medium">
        {label}
      </label>
      <input
        id={id}
        type="number"
        inputMode="numeric"
        min={1}
        max={MAX_WEEKS}
        value={text ?? value}
        aria-invalid={invalid}
        aria-describedby="weeks-help"
        onChange={(e) => {
          setText(e.target.value)
          const n = Number(e.target.value)
          if (e.target.value !== '' && isWeeks(n)) onChange(n)
        }}
        onBlur={() => setText(undefined)}
        className={`${FIELD} w-24 aria-invalid:border-2`}
      />
    </div>
  )
}

export function RoadmapPage() {
  const org = useOrg()
  // The key gives each organisation its own state when the tab changes.
  return <RoadmapGenerator key={org.id} />
}

function RoadmapGenerator() {
  const { roadmap, focusActivities, maturity } = useLoaderData() as RoadmapData
  const org = useOrg()
  const store = useSaved<Plan>(`roadmap-${org.id}`, isPlan, EMPTY_PLAN)
  const plan = store.value
  const [scores] = useState(() => readStored(`assessment-${org.id}`, isScores, {}))
  const suggested = topGaps(maturity, scores, MAX_FOCUS).map((g) => g.componentId)
  const focus = (plan.focus ?? suggested).filter((id) => getComponentDef(id))
  const slots = schedule(roadmap, plan)
  const total = slots.at(-1)!.lastWeek
  const changed = plan.start !== '' || Object.keys(plan.weeks).length > 0 || plan.focus !== undefined

  const actionFor = (id: string) => {
    const item = maturity.items.find((i) => i.componentId === id)
    return ((scores[id] ?? 1) <= 2 ? item?.early : item?.later) ?? ''
  }
  const focusText = (phase: keyof FocusActivities, id: string) =>
    focusActivities[phase].replace('{component}', getComponentDef(id)?.name ?? id).replace('{action}', actionFor(id))
  const toggle = (id: string) =>
    store.set({ ...plan, focus: focus.includes(id) ? focus.filter((f) => f !== id) : [...focus, id] })

  return (
    <article>
      <PageTitle documentTitle={`Roadmap, ${org.shortName}`}>{roadmap.title}</PageTitle>
      <ExecSummary paragraphs={roadmap.execSummary} />

      <WithContents
        items={[
          { id: 'plan', label: 'Your plan' },
          { id: 'timeline', label: 'Timeline' },
          ...roadmap.phases.map((p) => ({ id: p.id, label: p.name })),
          { id: 'notes', label: 'Before you use it' },
        ]}
      >
        <Section id="plan" title="Your plan">
          <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor="start" className="font-medium">
                Start date (optional)
              </label>
              <input
                id="start"
                type="date"
                value={plan.start}
                onChange={(e) => {
                  const start = e.target.value
                  if (start === '' || parseDate(start)) store.set({ ...plan, start })
                }}
                className={FIELD}
              />
            </div>

            <fieldset>
              <legend className="text-lg font-bold">Planning assumptions</legend>
              <p id="weeks-help" className="max-w-prose text-muted">
                Length of each phase in weeks, from 1 to {MAX_WEEKS}. The numbers are our starting assumptions and not
                measured averages. Change them to fit your situation.
              </p>
              <div className="mt-4 flex flex-wrap gap-6">
                {roadmap.phases.map((p, i) => (
                  <WeeksInput
                    key={p.id}
                    id={`weeks-${p.id}`}
                    label={p.name}
                    value={slots[i]!.weeks}
                    onChange={(n) => store.set({ ...plan, weeks: { ...plan.weeks, [p.id]: n } })}
                  />
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="text-lg font-bold">Focus components</legend>
              <p className="max-w-prose text-muted">
                Choose up to {MAX_FOCUS}. They add specific work to every phase.{' '}
                {plan.focus !== undefined ? (
                  'This is your own choice.'
                ) : suggested.length > 0 ? (
                  'The largest gaps from your assessment are selected.'
                ) : (
                  <>
                    Take the{' '}
                    <Link className="link" to={`/${org.id}/assessment`}>
                      maturity assessment
                    </Link>{' '}
                    first to see your largest gaps here.
                  </>
                )}
              </p>
              <div className="mt-4 grid gap-x-6 gap-y-1 sm:grid-cols-2">
                {COMPONENTS.map((c) => {
                  const checked = focus.includes(c.id)
                  const full = !checked && focus.length >= MAX_FOCUS
                  return (
                    <label
                      key={c.id}
                      className={`flex items-start gap-3 rounded-md px-3 py-1.5 has-checked:bg-tint has-checked:font-medium ${full ? 'text-muted' : 'cursor-pointer hover:bg-surface'}`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        disabled={full}
                        onChange={() => toggle(c.id)}
                        className="mt-1 size-4 shrink-0 accent-(--accent)"
                      />
                      {c.name}
                    </label>
                  )
                })}
              </div>
              {focus.length >= MAX_FOCUS && (
                <p className="mt-2 text-sm text-muted">Remove one to choose another.</p>
              )}
            </fieldset>
          </form>
          <div className="mt-8">
            <SaveBar
              kind="roadmap"
              org={org.id}
              // Includes the suggested focus, so that the file is complete by itself.
              data={{ ...plan, focus }}
              hasData={changed}
              isValid={isPlan}
              saved={store.saved}
              onImport={store.replace}
              onClear={() => store.replace(EMPTY_PLAN)}
              onUndo={store.undo}
            />
          </div>
        </Section>

        <Section id="timeline" title="Timeline">
          <p className="mb-6 max-w-prose">
            {weeksText(total)} in total, based on the planning assumptions above. Move on when the exit criteria are met,
            and not because the date has come.
          </p>
          <ol className="space-y-4">
            {slots.map((s) => (
              <li key={s.id} className="grid gap-x-6 gap-y-1 md:grid-cols-[14rem_1fr] md:items-center">
                <p>
                  <Link className="link font-semibold" to={`#${s.id}`}>
                    {roadmap.phases.find((p) => p.id === s.id)!.name}
                  </Link>
                  <span className="block text-sm text-muted">
                    {slotText(s)} ({weeksText(s.weeks)})
                  </span>
                </p>
                <div className="h-5 rounded-sm bg-surface" aria-hidden>
                  <div
                    className="h-full min-w-1 rounded-sm bg-accent"
                    style={{ marginLeft: `${((s.firstWeek - 1) / total) * 100}%`, width: `${(s.weeks / total) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ol>
        </Section>

        {roadmap.phases.map((p, i) => (
          <Section key={p.id} id={p.id} title={`${i + 1}. ${p.name}`}>
            <p className="text-sm font-medium text-muted">
              {slotText(slots[i]!)} ({weeksText(slots[i]!.weeks)}, planning assumption)
            </p>
            <p className="mt-2 max-w-prose text-lg">{p.purpose}</p>
            <div className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-2">
              <div>
                <h3 className="mb-2 font-bold">Start when</h3>
                <BulletList items={p.entry} />
              </div>
              <div>
                <h3 className="mb-2 font-bold">Finish when</h3>
                <BulletList items={p.exit} />
              </div>
              <div>
                <h3 className="mb-2 font-bold">Activities</h3>
                <BulletList items={p.activities} />
              </div>
              <div>
                <h3 className="mb-2 font-bold">Deliverables</h3>
                <BulletList items={p.deliverables} />
              </div>
            </div>
            {focus.length > 0 && (
              <div className="mt-8 rounded-lg bg-tint p-5">
                <h3 className="mb-2 font-bold">Work on your focus components</h3>
                <ul className="max-w-prose space-y-2">
                  {focus.map((id) => (
                    <li key={id}>
                      {focusText(p.id, id)}{' '}
                      {p.id === 'design' && (
                        <Link className="link" to={`/${org.id}/components/${id}#steps`}>
                          See the steps
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <h3 className="mt-8 mb-2 font-bold">Roles</h3>
            <DefinitionRows items={p.roles.map((r) => ({ term: r.role, detail: r.does }))} />
            <h3 className="mt-8 mb-2 font-bold">Risks</h3>
            <DefinitionRows items={p.risks.map((r) => ({ term: r.risk, detail: r.response }))} />
          </Section>
        ))}

        <Section id="notes" title="Before you use it">
          <BulletList items={roadmap.notes} />
          <p className="mt-4 max-w-prose text-muted">
            No outside source is cited here. Phases, durations and criteria are our own professional opinion.
          </p>
        </Section>
      </WithContents>
    </article>
  )
}
