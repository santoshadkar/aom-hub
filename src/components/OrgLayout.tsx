import { NavLink, Outlet, useRouteLoaderData } from 'react-router'
import { articlesFor } from '@/lib/content'
import type { Org } from '@/schema'
import { accentStyle } from './Layout'

export function useOrg(): Org {
  return useRouteLoaderData('org') as Org
}

export function OrgLayout() {
  const org = useOrg()
  const items = [
    ...articlesFor(org.id).map((a) => ({ to: `/${org.id}/${a.slug}`, label: a.navTitle })),
    { to: `/${org.id}/canvas`, label: 'Canvas' },
    { to: `/${org.id}/components`, label: 'The 15 components' },
    { to: `/${org.id}/roles`, label: 'Roles and RACI' },
    { to: `/${org.id}/cadence`, label: 'Cadence' },
    { to: `/${org.id}/metrics`, label: 'Metrics' },
    { to: `/${org.id}/risks`, label: 'Risks' },
  ]
  return (
    <div className="accent-scope" style={accentStyle(org)}>
      <nav aria-label={`${org.name} sections`} className="-mt-4 mb-10 overflow-x-auto border-b border-line">
        <ul className="flex gap-6">
          {items.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className="block border-b-2 border-transparent py-2 text-sm font-medium whitespace-nowrap text-muted hover:text-ink aria-[current=page]:border-accent aria-[current=page]:text-ink"
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <Outlet />
    </div>
  )
}
