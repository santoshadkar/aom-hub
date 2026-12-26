import { useState, type ReactNode } from 'react'
import { Link, useLoaderData } from 'react-router'
import { SourceLines } from '@/components/SourceList'
import { BulletList, PageTitle } from '@/components/ui'
import { ORGS } from '@/lib/content'
import { isComplete, recommend, type Answers, type Layer, type Recommendation } from '@/lib/selector'
import { readStored, writeStored } from '@/lib/storage'
import type { Framework, SelectorQuestion } from '@/schema'

export type FrameworksData = { frameworks: Framework[]; questions: SelectorQuestion[] }

const STORE = 'framework-answers'
const isAnswers = (v: unknown): v is Answers =>
  typeof v === 'object' && v !== null && !Array.isArray(v) && Object.values(v).every((x) => typeof x === 'string')

const LAYERS: { id: Layer; title: string }[] = [
  { id: 'team', title: 'For each team' },
  { id: 'scale', title: 'Between teams' },
]

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h4 className="mb-2 font-bold">{title}</h4>
      {children}
    </div>
  )
}

function Editions({ framework }: { framework: Framework }) {
  return (
    <dl className="grid gap-4 sm:grid-cols-2">
      {framework.editions?.map((e) => (
        <div key={e.name}>
          <dt className="font-semibold">{e.name}</dt>
          <dd className="text-muted">
            {e.description} {e.chooseWhen}
          </dd>
        </div>
      ))}
    </dl>
  )
}

function Result({ title, result }: { title: string; result: Recommendation }) {
  const { best, runnerUp, close, ruledOut, changes } = result
  const f = best.framework
  return (
    <section aria-label={title} className="border-t-2 border-accent pt-6">
      <p className="text-sm font-bold text-muted">{title}</p>
      <h3 className="mt-1 text-2xl font-bold tracking-tight">{f.name}</h3>
      <p className="mt-2 max-w-prose">{f.summary}</p>
      <div className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-2">
        {runnerUp ? (
          <>
            <Part title="Why it fits your answers">
              {best.reasonsFor.length > 0 ? (
                <BulletList items={best.reasonsFor} />
              ) : (
                <p>Nothing in your answers speaks strongly for it. It has the fewest points against it.</p>
              )}
            </Part>
            {best.reasonsAgainst.length > 0 && (
              <Part title="Points against it">
                <BulletList items={best.reasonsAgainst} />
              </Part>
            )}
          </>
        ) : (
          <Part title="Why">
            <p className="max-w-prose">{ruledOut[0]?.reason}</p>
          </Part>
        )}
        <Part title="What it would not suit">
          <BulletList items={f.doesNotSuit} />
        </Part>
        <Part title="First step">
          <p className="max-w-prose">{f.startWith}</p>
        </Part>
        {f.editions && (
          <Part title="Which version">
            <Editions framework={f} />
          </Part>
        )}
        {runnerUp && (
          <Part title={close ? 'Close call' : 'Next best'}>
            <p className="max-w-prose">
              <strong>{runnerUp.framework.name}.</strong>{' '}
              {close
                ? 'Your answers separate the two only slightly. Compare both before you decide.'
                : 'Worth reading if the first choice cannot be used.'}
            </p>
          </Part>
        )}
        <Part title="What would change this answer">
          {changes.length > 0 ? (
            <ul className="max-w-prose space-y-2">
              {changes.map((c) => (
                <li key={c.question + c.answer}>
                  {c.question} <span className="text-muted">If you answered</span> &ldquo;{c.answer}&rdquo;:{' '}
                  <strong>{c.becomes}</strong>
                </li>
              ))}
            </ul>
          ) : (
            <p>No single different answer would change it.</p>
          )}
        </Part>
        {ruledOut.length > 0 && runnerUp && (
          <Part title="Ruled out">
            <ul className="max-w-prose space-y-2">
              {ruledOut.map((r) => (
                <li key={r.framework.id}>
                  <strong>{r.framework.name}.</strong> {r.reason}
                </li>
              ))}
            </ul>
          </Part>
        )}
      </div>
    </section>
  )
}

function FrameworkEntry({ framework: f }: { framework: Framework }) {
  return (
    <section aria-labelledby={f.id} className="border-t border-line py-10">
      <h3 id={f.id} className="text-xl font-bold">
        {f.name}
      </h3>
      <p className="text-sm font-medium text-muted">{f.kind}</p>
      <p className="mt-3 max-w-prose">{f.summary}</p>
      <div className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-2">
        <Part title="Main ideas">
          <BulletList items={f.keyIdeas} />
        </Part>
        <Part title="Suits">
          <BulletList items={f.suits} />
        </Part>
        <Part title="Does not suit">
          <BulletList items={f.doesNotSuit} />
        </Part>
        <Part title="First step">
          <p className="max-w-prose">{f.startWith}</p>
        </Part>
        {f.editions && (
          <Part title="Versions">
            <Editions framework={f} />
          </Part>
        )}
        <Part title="Source">
          <SourceLines ids={f.sourceIds} />
        </Part>
      </div>
    </section>
  )
}

export function FrameworksPage() {
  const { frameworks, questions } = useLoaderData() as FrameworksData
  const [answers, setAnswers] = useState<Answers>(() => readStored(STORE, isAnswers, {}))
  const save = (next: Answers) => {
    setAnswers(next)
    writeStored(STORE, next)
  }
  const answered = questions.filter((q) => q.options.some((o) => o.id === answers[q.id])).length
  const complete = isComplete(questions, answers)
  const org = ORGS.find((o) => o.id === answers.org)

  return (
    <>
      <PageTitle documentTitle="Framework selector">Which framework fits your situation?</PageTitle>
      <p className="mt-5 max-w-2xl text-lg text-muted">
        Answer {questions.length} questions. You get one choice for each team and one for the work between teams, with the
        reasons, the limits and what would change the answer.
      </p>

      <form className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
        {questions.map((q, i) => (
          <fieldset key={q.id} aria-describedby={`${q.id}-help`}>
            <legend className="text-lg font-bold">
              {i + 1}. {q.question}
            </legend>
            <p id={`${q.id}-help`} className="text-sm text-muted">
              {q.help}
            </p>
            <div className="mt-3 space-y-1">
              {q.options.map((o) => (
                <label
                  key={o.id}
                  className="flex cursor-pointer items-start gap-3 rounded-md px-3 py-2 hover:bg-surface has-checked:bg-tint has-checked:font-medium"
                >
                  <input
                    type="radio"
                    name={q.id}
                    value={o.id}
                    checked={answers[q.id] === o.id}
                    onChange={() => save({ ...answers, [q.id]: o.id })}
                    className="mt-1 size-4 shrink-0 accent-(--accent)"
                  />
                  {o.label}
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </form>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <p role="status" className="font-medium">
          {complete
            ? 'All questions answered. Your recommendation is below.'
            : `${answered} of ${questions.length} questions answered.`}
        </p>
        {answered > 0 && (
          <button
            type="button"
            onClick={() => save({})}
            className="rounded-md border border-control px-4 py-2 text-sm font-medium hover:bg-surface"
          >
            Clear answers
          </button>
        )}
      </div>

      {complete && (
        <section aria-labelledby="result" className="mt-14">
          <h2 id="result" className="text-3xl font-bold tracking-tight">
            Our recommendation
          </h2>
          <p className="mt-2 max-w-prose text-muted">
            A starting point for discussion, based on our own professional opinion. It is not an official position of any
            framework owner.
          </p>
          <div className="mt-8 space-y-14">
            {LAYERS.map((l) => (
              <Result key={l.id} title={l.title} result={recommend(frameworks, questions, l.id, answers)} />
            ))}
          </div>
          {org && (
            <p className="mt-10 max-w-prose">
              A framework covers only part of the model. Continue with{' '}
              <Link className="link" to={`/${org.id}/components/organisation-team-design`}>
                organisation and team design
              </Link>{' '}
              and{' '}
              <Link className="link" to={`/${org.id}/components/planning-ways-of-working`}>
                planning and ways of working
              </Link>{' '}
              for {org.name} organisations.
            </p>
          )}
        </section>
      )}

      <section aria-labelledby="all" className="mt-20">
        <h2 id="all" className="text-3xl font-bold tracking-tight">
          All the options
        </h2>
        <ul className="mt-4 mb-10 flex flex-wrap gap-x-6 gap-y-2">
          {frameworks.map((f) => (
            <li key={f.id}>
              <Link className="link" to={`#${f.id}`}>
                {f.name}
              </Link>
            </li>
          ))}
        </ul>
        {frameworks.map((f) => (
          <FrameworkEntry key={f.id} framework={f} />
        ))}
      </section>
    </>
  )
}
