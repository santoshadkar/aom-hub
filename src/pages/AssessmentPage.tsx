import { Link, useLoaderData } from 'react-router'
import { useOrg } from '@/components/OrgLayout'
import { RadarChart } from '@/components/RadarChart'
import { SaveBar } from '@/components/SaveBar'
import { DefinitionRows, ExecSummary, PageTitle, Section, WithContents } from '@/components/ui'
import { isScores, topGaps, type Scores } from '@/lib/assessment'
import { COMPONENTS, getComponentDef } from '@/lib/content'
import { useSaved } from '@/lib/useSaved'
import type { Maturity, MaturityLevel } from '@/schema'

export type AssessmentData = { maturity: Maturity; levels: MaturityLevel[] }

/** Drops anything that is not one of our components, for example from an edited file. */
const known = (scores: Scores): Scores =>
  Object.fromEntries(COMPONENTS.flatMap((c) => (scores[c.id] === undefined ? [] : [[c.id, scores[c.id]!]])))

export function AssessmentPage() {
  const org = useOrg()
  // The key gives each organisation its own state when the tab changes.
  return <Assessment key={org.id} />
}

function Assessment() {
  const { maturity, levels } = useLoaderData() as AssessmentData
  const org = useOrg()
  const store = useSaved<Scores>(`assessment-${org.id}`, isScores, {})
  const scores = known(store.value)
  const count = Object.keys(scores).length
  const total = COMPONENTS.length
  const items = COMPONENTS.map((c) => ({ def: c, item: maturity.items.find((i) => i.componentId === c.id)! }))
  const gaps = topGaps(maturity, scores)
  const name = (level: number) => levels[level - 1]!.name

  return (
    <article>
      <PageTitle documentTitle={`Maturity assessment, ${org.shortName}`}>{maturity.title}</PageTitle>
      <ExecSummary paragraphs={maturity.execSummary} />

      <WithContents
        items={[
          { id: 'levels', label: 'The five levels' },
          ...COMPONENTS.map((c) => ({ id: c.id, label: scores[c.id] ? `${c.name}: ${scores[c.id]}` : c.name })),
          { id: 'result', label: 'Your result' },
        ]}
      >
        <Section id="levels" title="The five levels">
          <DefinitionRows items={levels.map((l) => ({ term: `${l.level}. ${l.name}`, detail: l.meaning }))} />
          <p className="mt-6 mb-6 max-w-prose">
            For each component, choose the description that matches most ordinary weeks, not the best one. This is a tool
            for a conversation. It is not a benchmark, and it must not be used to compare teams or people.
          </p>
          <SaveBar
            kind="assessment"
            org={org.id}
            data={scores}
            hasData={count > 0}
            isValid={isScores}
            saved={store.saved}
            onImport={(s) => store.replace(known(s))}
            onClear={() => store.replace({})}
            onUndo={store.undo}
          />
        </Section>

        <div className="space-y-12">
          {items.map(({ def, item }) => (
            <fieldset key={def.id} id={def.id} className="min-w-0 border-t border-line pt-6">
              <legend className="contents">
                <h2 className="text-xl font-bold tracking-tight">
                  {def.order}. {def.name}
                </h2>
              </legend>
              <p className="text-sm text-muted">
                {def.summary}{' '}
                <Link className="link" to={`/${org.id}/components/${def.id}`}>
                  Read the component
                </Link>
              </p>
              <div className="mt-4 space-y-1">
                {item.levels.map((behaviour, i) => {
                  const level = i + 1
                  return (
                    <label
                      key={level}
                      className="grid cursor-pointer grid-cols-[1.25rem_1fr] gap-x-3 rounded-md px-3 py-2 hover:bg-surface has-checked:bg-tint sm:grid-cols-[1.25rem_8.5rem_1fr]"
                    >
                      <input
                        type="radio"
                        name={def.id}
                        value={level}
                        checked={scores[def.id] === level}
                        onChange={() => store.set({ ...scores, [def.id]: level })}
                        className="mt-1 size-4 accent-(--accent)"
                      />
                      <span className="font-semibold">
                        {level}. {name(level)}
                      </span>
                      <span className="col-start-2 max-w-prose sm:col-start-3">{behaviour}</span>
                    </label>
                  )
                })}
              </div>
            </fieldset>
          ))}
        </div>

        <Section id="result" title="Your result">
          <p role="status" className="max-w-prose">
            {count === 0
              ? 'Score at least one component to see your result.'
              : count < total
                ? `${count} of ${total} components scored. The result will change as you add more.`
                : `All ${total} components scored.`}
          </p>
          {count > 0 && (
            <>
              <div className="mt-6 grid items-center gap-10 xl:grid-cols-[3fr_2fr]">
                <RadarChart
                  title={`Radar chart of maturity levels for ${count} of ${total} components. The same values are in the table.`}
                  points={COMPONENTS.map((c) => {
                    const value = scores[c.id]
                    return { id: c.id, label: c.short, value, valueName: value ? name(value) : undefined }
                  })}
                />
                <table className="w-full border-collapse text-left text-sm">
                  <caption className="pb-2 text-left text-muted">Level for each component</caption>
                  <thead>
                    <tr className="border-b-2 border-accent">
                      <th scope="col" className="py-1.5 pr-4 font-semibold">Component</th>
                      <th scope="col" className="py-1.5 font-semibold">Level</th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPONENTS.map((c) => (
                      <tr key={c.id} className="border-b border-line">
                        <th scope="row" className="py-1.5 pr-4 font-normal">{c.name}</th>
                        <td className="py-1.5 whitespace-nowrap">
                          {scores[c.id] ? `${scores[c.id]} ${name(scores[c.id]!)}` : <span className="text-muted">Not scored</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <h3 className="mt-14 text-xl font-bold">{gaps.length === 1 ? 'Your largest gap' : `Your top ${gaps.length} gaps`}</h3>
              {gaps.length === 0 ? (
                <p className="mt-2 max-w-prose">No gaps: every scored component is at level 5. Ask somebody outside the team to check.</p>
              ) : (
                <>
                  <p className="mt-2 max-w-prose text-muted">
                    The lowest levels come first. When levels are equal, we use our recommended order. {maturity.priorityReason}
                  </p>
                  <ol className="mt-6 divide-y divide-line border-y border-line">
                    {gaps.map((g, i) => (
                      <li key={g.componentId} className="py-6">
                        <h4 className="text-lg font-bold">
                          {i + 1}. {getComponentDef(g.componentId)?.name}
                        </h4>
                        <dl className="mt-3 grid gap-x-8 gap-y-3 md:grid-cols-2">
                          <div>
                            <dt className="text-sm font-bold">Today: {g.level} {name(g.level)}</dt>
                            <dd className="text-muted">{g.now}</dd>
                          </div>
                          <div>
                            <dt className="text-sm font-bold">Next: {g.level + 1} {name(g.level + 1)}</dt>
                            <dd className="text-muted">{g.next}</dd>
                          </div>
                        </dl>
                        <p className="mt-3 max-w-prose">
                          <strong>Suggested next action:</strong> {g.action}
                        </p>
                        <p className="mt-2">
                          <Link className="link" to={`/${org.id}/components/${g.componentId}#steps`}>
                            How to define it
                          </Link>
                        </p>
                      </li>
                    ))}
                  </ol>
                  <p className="mt-6 max-w-prose">
                    These gaps are suggested as the focus of your{' '}
                    <Link className="link font-semibold" to={`/${org.id}/roadmap`}>
                      transformation roadmap
                    </Link>
                    .
                  </p>
                </>
              )}
            </>
          )}
        </Section>
      </WithContents>
    </article>
  )
}
