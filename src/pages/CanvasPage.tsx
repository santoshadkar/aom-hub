import { Link, useLoaderData } from 'react-router'
import { useOrg } from '@/components/OrgLayout'
import { ExecSummary, PageTitle } from '@/components/ui'
import { CANVAS_GROUPS, getComponentDef, isComponentWritten } from '@/lib/content'
import type { Canvas } from '@/schema'

const COLUMNS: Record<number, string> = { 2: 'md:grid-cols-2', 3: 'md:grid-cols-3', 4: 'md:grid-cols-2 xl:grid-cols-4' }

export function CanvasPage() {
  const canvas = useLoaderData() as Canvas
  const org = useOrg()
  const position = new Map(canvas.cells.map((c) => [c.componentId, c.position]))

  return (
    <>
      <PageTitle documentTitle={`Canvas, ${org.shortName}`}>{canvas.title}</PageTitle>
      <ExecSummary paragraphs={canvas.execSummary} />
      <p className="mt-6">
        <Link className="link" to={`/${org.id}/builder`}>
          Write your own canvas in the Builder
        </Link>
      </p>
      <div className="mt-6 overflow-hidden rounded-lg border border-line">
        {CANVAS_GROUPS.map((group) => (
          <section
            key={group.label}
            aria-label={group.label}
            className="grid border-b border-line last:border-b-0 lg:grid-cols-[9rem_1fr]"
          >
            <h2 className="bg-tint px-4 py-3 font-bold text-accent lg:py-5">{group.label}</h2>
            <ul className={`grid gap-px bg-line ${COLUMNS[group.componentIds.length]}`}>
              {group.componentIds.map((id) => (
                <li key={id} className="bg-page p-4 lg:p-5">
                  <h3 className="font-semibold">
                    {isComponentWritten(org.id, id) ? (
                      <Link className="link" to={`/${org.id}/components/${id}`}>
                        {getComponentDef(id)?.name}
                      </Link>
                    ) : (
                      <>
                        {getComponentDef(id)?.name}{' '}
                        <span className="text-sm font-normal text-muted">(not yet written)</span>
                      </>
                    )}
                  </h3>
                  <p className="mt-2 text-sm">{position.get(id)}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}
