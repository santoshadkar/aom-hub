import { Check, Circle, CircleDashed } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useLoaderData, useSearchParams } from 'react-router'
import { AomDocumentView } from '@/components/AomDocumentView'
import { useOrg } from '@/components/OrgLayout'
import { SaveBar } from '@/components/SaveBar'
import { BulletList } from '@/components/ui'
import { buildDocument } from '@/lib/aomDocument'
import { isScores, topGaps } from '@/lib/assessment'
import {
  buildKey, EMPTY_BUILD, fillWithRecommendations, isBuild, isBuildEmpty, OWN, RECOMMENDED, statusOf,
  type Answer, type Build, type Details, type Status,
} from '@/lib/builder'
import { CANVAS_GROUPS, COMPONENTS, getComponentDef, type BuilderData } from '@/lib/content'
import { getCanvas } from '@/lib/pageContent'
import { dateText, EMPTY_PLAN, isPlan, schedule, slotText } from '@/lib/roadmap'
import { readStored } from '@/lib/storage'
import { useSaved } from '@/lib/useSaved'
import type { ComponentContent } from '@/schema'

const START = 'start'
const DOCUMENT = 'document'
const STEPS = [START, ...COMPONENTS.map((c) => c.id), DOCUMENT]

const FIELD = 'mt-1 block w-full rounded-md border border-control bg-page px-3 py-2'
const SECONDARY = 'rounded-md border border-control px-4 py-2 text-sm font-medium hover:bg-surface'
const PRIMARY = 'rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-page hover:opacity-90'

const STATE_UI: Record<Status['state'], { label: string; Icon: typeof Check }> = {
  empty: { label: 'Not started', Icon: CircleDashed },
  partial: { label: 'In progress', Icon: Circle },
  complete: { label: 'Complete', Icon: Check },
}

function Field({ id, label, help, children }: { id: string; label: string; help?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="font-bold">
        {label}
      </label>
      {help && (
        <p id={`${id}-help`} className="max-w-prose text-sm text-muted">
          {help}
        </p>
      )}
      {children}
    </div>
  )
}

export function BuilderPage() {
  const org = useOrg()
  // The key gives each organisation its own state when the tab changes.
  return <Builder key={org.id} />
}

function Builder() {
  const { contents, roadmap, maturity } = useLoaderData() as BuilderData
  const org = useOrg()
  const [params, setParams] = useSearchParams()
  const step = STEPS.find((s) => s === params.get('step')) ?? START
  const index = STEPS.indexOf(step)
  const store = useSaved<Build>(buildKey(org.id), isBuild, EMPTY_BUILD)
  const build = store.value
  const suggestions = new Map(getCanvas(org.id)!.cells.map((c) => [c.componentId, c.position]))
  const statuses = new Map(
    contents.map((c) => [c.componentId, statusOf(c, build.answers[c.componentId], suggestions.get(c.componentId) ?? '')]),
  )
  const complete = [...statuses.values()].filter((s) => s.state === 'complete').length

  // A new step is like a new page: start at its heading.
  const heading = useRef<HTMLHeadingElement>(null)
  const shown = useRef(step)
  useEffect(() => {
    if (shown.current === step) return
    shown.current = step
    heading.current?.focus()
  }, [step])

  const go = (next: string) => setParams(next === START ? {} : { step: next })
  const label = (s: string) => (s === START ? 'Start' : s === DOCUMENT ? 'Your document' : getComponentDef(s)!.name)
  const update = (id: string, change: Partial<Answer>) =>
    store.set({ ...build, answers: { ...build.answers, [id]: { ...build.answers[id], ...change } } })

  const content = contents.find((c) => c.componentId === step)
  const title =
    step === START ? 'Build your operating model' : step === DOCUMENT ? 'Your document' : `${getComponentDef(step)!.order}. ${label(step)}`

  const makeDocument = () => {
    const scores = readStored(`assessment-${org.id}`, isScores, {})
    const plan = readStored(`roadmap-${org.id}`, isPlan, EMPTY_PLAN)
    return buildDocument({
      org,
      build,
      contents,
      suggestions,
      groups: CANVAS_GROUPS,
      nameOf: (id) => getComponentDef(id)?.name ?? id,
      gaps: topGaps(maturity, scores),
      phases: schedule(roadmap, plan).map((s, i) => ({ name: roadmap.phases[i]!.name, when: slotText(s), purpose: roadmap.phases[i]!.purpose })),
      date: dateText(new Date()),
    })
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[15rem_minmax(0,1fr)] print:block">
      <title>{`${title}, Builder, ${org.shortName} | AOM Hub`}</title>
      <nav aria-label="Builder steps" className="print:hidden">
        <div className="lg:hidden">
          <label htmlFor="builder-step" className="font-medium">
            Step {index + 1} of {STEPS.length}
          </label>
          <select id="builder-step" value={step} onChange={(e) => go(e.target.value)} className={FIELD}>
            {STEPS.map((s) => (
              <option key={s} value={s}>
                {label(s)}
                {statuses.has(s) ? ` (${STATE_UI[statuses.get(s)!.state].label.toLowerCase()})` : ''}
              </option>
            ))}
          </select>
        </div>
        <ol className="sticky top-24 -mx-1 hidden max-h-[calc(100dvh-7rem)] space-y-0.5 overflow-y-auto px-1 pb-1 text-sm lg:block">
          {STEPS.map((s) => {
            const state = statuses.get(s)?.state
            const { Icon, label: stateLabel } = STATE_UI[state ?? 'empty']
            return (
              <li key={s}>
                <Link
                  to={s === START ? '?' : `?step=${s}`}
                  aria-current={s === step ? 'step' : undefined}
                  className="flex items-start gap-2 rounded px-2 py-1.5 text-muted hover:text-ink aria-[current=step]:bg-tint aria-[current=step]:font-semibold aria-[current=step]:text-ink"
                >
                  {state ? (
                    <Icon size={16} aria-label={stateLabel} role="img" className={`mt-0.5 shrink-0 ${state === 'empty' ? '' : 'text-accent'}`} />
                  ) : (
                    <span className="w-4 shrink-0" />
                  )}
                  {label(s)}
                </Link>
              </li>
            )
          })}
        </ol>
      </nav>

      <div className="min-w-0">
        <h1 ref={heading} tabIndex={-1} className="text-3xl font-bold tracking-tight print:hidden">
          {title}
        </h1>
        {step === START && (
          <StartStep
            details={build.details}
            complete={complete}
            onChange={(details) => store.set({ ...build, details })}
            onFill={() => store.replace(fillWithRecommendations(build, suggestions))}
            saveBar={
              <SaveBar
                kind="builder"
                org={org.id}
                data={build}
                hasData={!isBuildEmpty(build)}
                isValid={isBuild}
                saved={store.saved}
                onImport={store.replace}
                onClear={() => store.replace(EMPTY_BUILD)}
                onUndo={store.undo}
              />
            }
          />
        )}
        {content && (
          <ComponentStep
            // A new key resets which questions are open.
            key={step}
            content={content}
            answer={build.answers[step] ?? {}}
            status={statuses.get(step)!}
            suggestion={suggestions.get(step) ?? ''}
            onChange={(change) => update(step, change)}
          />
        )}
        {step === DOCUMENT && <AomDocumentView doc={makeDocument()} org={org.id} />}
        {!store.saved && step !== START && (
          <p role="alert" className="mt-6 max-w-prose font-medium print:hidden">
            Your browser did not save the last change. Go to Start and export a file to keep your work.
          </p>
        )}

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 print:hidden">
          {index > 0 ? (
            <button type="button" className={SECONDARY} onClick={() => go(STEPS[index - 1]!)}>
              Back: {label(STEPS[index - 1]!)}
            </button>
          ) : (
            <span />
          )}
          {index < STEPS.length - 1 && (
            <button type="button" className={PRIMARY} onClick={() => go(STEPS[index + 1]!)}>
              Next: {label(STEPS[index + 1]!)}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

function StartStep({ details, complete, onChange, onFill, saveBar }: {
  details: Details
  complete: number
  onChange: (d: Details) => void
  onFill: () => void
  saveBar: ReactNode
}) {
  const org = useOrg()
  const [filled, setFilled] = useState(false)
  const field = (key: keyof Details, label: string, help: string) => (
    <Field id={`builder-${key}`} label={label} help={help}>
      <input
        id={`builder-${key}`}
        type="text"
        value={details[key]}
        maxLength={300}
        aria-describedby={`builder-${key}-help`}
        onChange={(e) => onChange({ ...details, [key]: e.target.value })}
        className={`${FIELD} max-w-xl`}
      />
    </Field>
  )
  return (
    <div className="mt-6 space-y-10">
      <div className="max-w-prose space-y-3">
        <p className="text-lg text-muted">
          Go through the {COMPONENTS.length} components for a {org.name} organisation. For each one, choose an option,
          write your position, name who is accountable and agree a next step.
        </p>
        <p>
          You can stop at any time and skip what you do not know yet. The document at the end lists everything that is
          still open.
        </p>
        <p role="status" className="font-medium">
          {complete} of {COMPONENTS.length} components complete.
        </p>
      </div>
      <div className="space-y-6">
        {field('name', 'Name', 'The organisation, client account, value stream or product that this model is for.')}
        {field('scope', 'Scope', 'Which teams and locations are included, and what is left out.')}
        {field('author', 'Prepared by', 'A person or group. It appears on the first page.')}
      </div>
      <div>
        <h2 className="text-xl font-bold">A quick first draft</h2>
        <p className="mt-1 mb-4 max-w-prose">
          Fill every empty component with our recommended option and position. What you wrote stays as it is. Owners and
          next steps remain open, and the document marks each text that you have not adapted.
        </p>
        <button
          type="button"
          className={SECONDARY}
          onClick={() => {
            onFill()
            setFilled(true)
          }}
        >
          Fill empty components with our recommendations
        </button>
        <p role="status" className="mt-3 text-sm">
          {filled && 'Done. Now go through the steps, adapt each text and add owners. You can undo this below.'}
        </p>
      </div>
      <div>
        <h2 className="mb-4 text-xl font-bold">Your work</h2>
        {saveBar}
      </div>
    </div>
  )
}

function ComponentStep({ content, answer, status, suggestion, onChange }: {
  content: ComponentContent
  answer: Answer
  status: Status
  suggestion: string
  onChange: (change: Partial<Answer>) => void
}) {
  const org = useOrg()
  const choices = [
    { value: RECOMMENDED, label: 'Our recommendation', text: content.recommendedDefault.choice },
    ...content.options.map((o) => ({ value: o.name, label: o.name, text: o.description })),
    { value: OWN, label: 'Our own approach', text: 'Describe it in your position below.' },
  ]
  return (
    <div className="mt-3 space-y-10">
      <p className="max-w-prose text-lg text-muted">
        {content.purpose}{' '}
        <Link className="link" to={`/${org.id}/components/${content.componentId}`}>
          Read the component
        </Link>
      </p>

      <fieldset>
        <legend className="text-xl font-bold">1. Choose an option</legend>
        <div className="mt-3 space-y-1">
          {choices.map((c) => (
            <label
              key={c.value}
              className="flex cursor-pointer items-start gap-3 rounded-md px-3 py-2.5 hover:bg-surface has-checked:bg-tint"
            >
              <input
                type="radio"
                name="choice"
                value={c.value}
                checked={answer.choice === c.value}
                onChange={() => onChange({ choice: c.value })}
                className="mt-1 size-4 shrink-0 accent-(--accent)"
              />
              <span className="max-w-prose">
                <strong>{c.label}</strong>
                <span className="block text-muted">{c.text}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="space-y-6">
        <h2 className="text-xl font-bold">2. Describe your model</h2>
        <Field id="position" label="Our position" help="One or two sentences that everybody would understand. This text appears on the one-page view.">
          <textarea
            id="position"
            rows={3}
            value={answer.position ?? ''}
            aria-describedby="position-help"
            onChange={(e) => onChange({ position: e.target.value })}
            className={`${FIELD} max-w-3xl`}
          />
          <div className="mt-2 flex flex-wrap items-center gap-3">
            {!answer.position?.trim() && (
              <button type="button" className={SECONDARY} onClick={() => onChange({ position: suggestion })}>
                Start from our wording
              </button>
            )}
            {status.unchanged && <p className="text-sm text-muted">This is our standard wording. Adapt it to your situation.</p>}
          </div>
        </Field>
        <Field id="owner" label="Accountable" help={`One person or role. We suggest: ${content.owner.accountable}.`}>
          <input
            id="owner"
            type="text"
            value={answer.owner ?? ''}
            maxLength={300}
            aria-describedby="owner-help"
            onChange={(e) => onChange({ owner: e.target.value })}
            className={`${FIELD} max-w-xl`}
          />
        </Field>
        <Field id="next" label="Next step" help={`What happens first, and by when. One idea: ${content.steps[0]!.title}. ${content.steps[0]!.detail}`}>
          <textarea
            id="next"
            rows={2}
            value={answer.next ?? ''}
            aria-describedby="next-help"
            onChange={(e) => onChange({ next: e.target.value })}
            className={`${FIELD} max-w-3xl`}
          />
        </Field>
      </div>

      <div>
        <h2 className="text-xl font-bold">3. Answer the design questions (optional)</h2>
        <p className="mt-1 mb-4 max-w-prose text-muted">
          {status.openQuestions.length} of {content.designQuestions.length} still open. Unanswered questions are listed at
          the end of the document.
        </p>
        <ul className="divide-y divide-line border-y border-line">
          {content.designQuestions.map((q, i) => (
            <li key={q.question} className="py-4">
              <Field id={`question-${i}`} label={q.question} help={q.whyItMatters}>
                <textarea
                  id={`question-${i}`}
                  rows={2}
                  value={answer.notes?.[q.question] ?? ''}
                  aria-describedby={`question-${i}-help`}
                  onChange={(e) => onChange({ notes: { ...answer.notes, [q.question]: e.target.value } })}
                  className={`${FIELD} max-w-3xl`}
                />
              </Field>
            </li>
          ))}
        </ul>
      </div>

      {status.missing.length > 0 && status.state !== 'empty' && (
        <div className="rounded-lg bg-surface p-5">
          <h2 className="mb-2 font-bold">To complete this component</h2>
          <BulletList items={status.missing} />
        </div>
      )}
    </div>
  )
}
