import { useState } from 'react'
import { useLoaderData } from 'react-router'
import { useOrg } from '@/components/OrgLayout'
import { SourceList } from '@/components/SourceList'
import { BulletList, DefinitionRows, ExecSummary, PageTitle, Section, WithContents } from '@/components/ui'
import type { Raci } from '@/schema'

const LETTERS = {
  A: { word: 'Accountable', meaning: 'answers for the result. One role only.', style: 'bg-accent text-page' },
  R: { word: 'Responsible', meaning: 'does the work.', style: 'border-2 border-accent text-accent' },
  C: { word: 'Consulted', meaning: 'gives advice before the decision.', style: 'border border-control text-ink' },
  I: { word: 'Informed', meaning: 'is told afterwards.', style: 'text-muted' },
} as const
type Letter = keyof typeof LETTERS

export function lettersFor(activity: Raci['activities'][number], roleId: string): Letter[] {
  const found: Letter[] = []
  if (activity.accountable === roleId) found.push('A')
  if (activity.responsible.includes(roleId)) found.push('R')
  if (activity.consulted.includes(roleId)) found.push('C')
  if (activity.informed.includes(roleId)) found.push('I')
  return found
}

function Mark({ letter }: { letter: Letter }) {
  return (
    <span className={`inline-grid size-7 shrink-0 place-items-center rounded text-sm font-bold ${LETTERS[letter].style}`}>
      <span aria-hidden>{letter}</span>
      <span className="sr-only">{LETTERS[letter].word}</span>
    </span>
  )
}

function Matrix({ raci }: { raci: Raci }) {
  const [only, setOnly] = useState('')
  const roles = only ? raci.roles.filter((r) => r.id === only) : raci.roles
  const activities = raci.activities.filter((a) => !only || lettersFor(a, only).length > 0)

  return (
    <>
      <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
        {(Object.keys(LETTERS) as Letter[]).map((l) => (
          <li key={l} className="flex items-center gap-3">
            <Mark letter={l} />
            <span>
              <strong aria-hidden>{LETTERS[l].word}</strong> {LETTERS[l].meaning}
            </span>
          </li>
        ))}
      </ul>
      <label className="mt-6 flex flex-wrap items-center gap-3 font-semibold">
        Show
        <select
          value={only}
          onChange={(e) => setOnly(e.target.value)}
          className="max-w-full min-w-0 rounded-md border border-control bg-page px-3 py-2 font-normal"
        >
          <option value="">All roles</option>
          {raci.roles.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </select>
      </label>
      <div className="relative mt-4 overflow-x-auto rounded-lg border border-line" tabIndex={0} role="group" aria-label="RACI table">
        <table className={`border-collapse text-left text-sm ${only ? 'w-full' : 'w-full min-w-[56rem]'}`}>
          <thead>
            <tr className="border-b-2 border-accent align-bottom">
              <th scope="col" className="sticky left-0 bg-page p-3 font-semibold">
                Activity
              </th>
              {roles.map((r) => (
                <th key={r.id} scope="col" className="p-2 text-center font-semibold">
                  {r.short}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {activities.map((a) => (
              <tr key={a.activity} className="border-b border-line last:border-b-0">
                <th scope="row" className="sticky left-0 w-40 min-w-40 bg-page p-3 font-medium sm:w-56 sm:min-w-56">
                  {a.activity}
                </th>
                {roles.map((r) => (
                  <td key={r.id} className="p-2 text-center">
                    <span className="inline-flex gap-1">
                      {lettersFor(a, r.id).map((l) => (
                        <Mark key={l} letter={l} />
                      ))}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

export function RolesPage() {
  const raci = useLoaderData() as Raci
  const org = useOrg()
  return (
    <article>
      <PageTitle documentTitle={`Roles and RACI, ${org.shortName}`}>{raci.title}</PageTitle>
      <ExecSummary paragraphs={raci.execSummary} />
      <WithContents
        items={[
          { id: 'roles', label: 'Roles' },
          { id: 'raci', label: 'RACI' },
          { id: 'role-changes', label: 'From old roles to new' },
          { id: 'notes', label: 'Before you use it' },
          { id: 'sources', label: 'Sources' },
        ]}
      >
        <Section id="roles" title="Roles">
          <DefinitionRows
            items={raci.roles.map((r) => ({
              term: r.name,
              detail: (
                <>
                  <span className="block">{r.purpose}</span>
                  <span className="mt-1 block text-ink">
                    <strong>Decides:</strong> {r.decides}
                  </span>
                </>
              ),
            }))}
          />
        </Section>
        <Section id="raci" title="RACI">
          <Matrix key={org.id} raci={raci} />
        </Section>
        <Section id="role-changes" title="From old roles to new">
          <DefinitionRows
            items={raci.roleChanges.map((c) => ({
              term: `${c.from} to ${c.to}`,
              detail: c.whatChanges,
            }))}
          />
        </Section>
        <Section id="notes" title="Before you use it">
          <BulletList items={raci.notes} />
        </Section>
        <Section id="sources" title="Sources">
          <SourceList ids={raci.sourceIds} />
        </Section>
      </WithContents>
    </article>
  )
}
