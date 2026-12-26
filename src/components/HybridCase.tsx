import { Link } from 'react-router'
import { BulletList } from '@/components/ui'
import { getComponentDef, getOrg } from '@/lib/content'
import type { Hybrid } from '@/schema'

export function HybridCase({ hybrid: h }: { hybrid: Hybrid }) {
  const start = getOrg(h.startWith)
  return (
    <section aria-labelledby={h.id} className="border-t border-line py-8">
      <h3 id={h.id} className="text-xl font-bold">
        {h.name}
      </h3>
      <p className="mt-2 max-w-prose">{h.situation}</p>
      <p className="mt-4 max-w-prose">
        <strong>Start with the </strong>
        <Link className="link font-bold" to={`/${h.startWith}/overview`}>
          {start?.name} tab
        </Link>
        <strong>.</strong> {h.startWhy}
      </p>
      <div className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-2">
        <div>
          <h4 className="mb-2 font-bold">Then read these from another tab</h4>
          <ul className="max-w-prose space-y-3">
            {h.borrow.map((b) => (
              <li key={b.componentId}>
                <Link className="link font-medium" to={`/${b.orgId}/components/${b.componentId}`}>
                  {getComponentDef(b.componentId)?.name} ({getOrg(b.orgId)?.shortName})
                </Link>
                <span className="block text-muted">{b.why}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-2 font-bold">Where it pulls in two directions</h4>
          <BulletList items={h.tensions} />
          <h4 className="mt-6 mb-2 font-bold">First step</h4>
          <p className="max-w-prose">{h.firstStep}</p>
        </div>
      </div>
    </section>
  )
}
