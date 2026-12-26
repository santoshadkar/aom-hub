import { useEffect, useRef } from 'react'
import { NavLink, Outlet, useLocation, useRouteLoaderData } from 'react-router'
import { articlesFor } from '@/lib/content'
import type { Org } from '@/schema'
import { accentStyle } from './Layout'

export function useOrg(): Org {
  return useRouteLoaderData('org') as Org
}

export function OrgLayout() {
  const org = useOrg()
  const { pathname } = useLocation()
  const menu = useRef<HTMLElement>(null)
  // On small screens the menu scrolls sideways, so bring the current page into view.
  useEffect(() => {
    const box = menu.current
    const current = box?.querySelector<HTMLElement>('[aria-current=page]')
    if (box && current) box.scrollLeft += current.getBoundingClientRect().left - box.getBoundingClientRect().left - 24
  }, [pathname])
  const items = [
    ...articlesFor(org.id).map((a) => ({ to: `/${org.id}/${a.slug}`, label: a.navTitle })),
    { to: `/${org.id}/canvas`, label: 'Canvas' },
    { to: `/${org.id}/components`, label: 'The 15 components' },
    { to: `/${org.id}/roles`, label: 'Roles and RACI' },
    { to: `/${org.id}/cadence`, label: 'Cadence' },
    { to: `/${org.id}/metrics`, label: 'Metrics' },
    { to: `/${org.id}/risks`, label: 'Risks' },
    { to: `/${org.id}/assessment`, label: 'Assessment' },
    { to: `/${org.id}/roadmap`, label: 'Roadmap' },
    { to: `/${org.id}/templates`, label: 'Templates' },
    { to: `/${org.id}/builder`, label: 'Builder' },
  ]
  return (
    <div className="accent-scope" style={accentStyle(org)}>
      <nav ref={menu} aria-label={`${org.name} sections`} className="-mt-4 mb-10 overflow-x-auto border-b border-line print:hidden">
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
