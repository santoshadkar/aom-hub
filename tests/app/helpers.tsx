import { render, screen, waitFor } from '@testing-library/react'
import axe from 'axe-core'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it } from 'vitest'
import { ARTICLES, COMPONENTS, isComponentWritten, ORGS } from '@/lib/content'
import { loadIndex } from '@/lib/search'
import { routes } from '@/routes'

export async function open(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  const view = render(<RouterProvider router={router} />)
  const heading = await screen.findByRole('heading', { level: 1 })
  return { router, heading, ...view }
}

const orgPages = (id: string) => [
  ...ARTICLES.filter((a) => a.orgId === id).map((a) => `/${id}/${a.slug}`),
  `/${id}/canvas`, `/${id}/components`, `/${id}/roles`, `/${id}/cadence`, `/${id}/metrics`, `/${id}/risks`,
  `/${id}/assessment`, `/${id}/roadmap`, `/${id}/templates`,
  `/${id}/builder`, `/${id}/builder?step=metrics`, `/${id}/builder?step=document`,
  ...COMPONENTS.filter((c) => isComponentWritten(id, c.id)).map((c) => `/${id}/components/${c.id}`),
]
const sharedPages = [
  '/', '/sources', '/builder', '/frameworks', '/glossary', '/compare', '/search', '/search?q=contract',
  ...COMPONENTS.map((c) => `/compare/${c.id}`),
]
const allPages = [...sharedPages, ...ORGS.flatMap((o) => orgPages(o.id))]

/** The sections that search results lead to, by page. Built once per test file. */
let targets: Promise<Map<string, Set<string>>> | undefined
const searchTargets = () =>
  (targets ??= loadIndex().then((docs) => {
    const map = new Map<string, Set<string>>()
    for (const { url } of docs) {
      const [page = '', hash] = url.split('#')
      expect(allPages, `search result ${url}`).toContain(page)
      const hashes = map.get(page) ?? new Set()
      if (hash) hashes.add(hash)
      map.set(page, hashes)
    }
    return map
  }))

/** One test file per group, because Vitest runs files in parallel. */
export function testPages(group: 'shared' | 'service' | 'gcc' | 'product') {
  const pages = group === 'shared' ? sharedPages : orgPages(group)
  describe(`${group} pages`, () => {
    it.each(pages)('%s has no axe violations and no broken internal links', async (path) => {
      const { heading, container } = await open(path)
      expect(heading.textContent).not.toBe('Page not found')
      await waitFor(() => expect(container.querySelector('[data-loading]')).toBeNull())
      // Colour contrast needs a real browser; the palette is checked in tests/content.
      const { violations } = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } })
      expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([])
      // Every search result for this page must lead to a section that exists.
      for (const hash of (await searchTargets()).get(path) ?? [])
        expect(document.getElementById(hash), `search result ${path}#${hash}`).not.toBeNull()
      for (const a of container.querySelectorAll('a')) {
        const href = a.getAttribute('href') ?? ''
        // Plain hash links bypass the router and break scrolling. Only the skip link may be one.
        if (href.startsWith('#')) expect(href, `${path} needs <Link to="${href}">`).toBe('#main')
        else if (href.startsWith('/')) {
          const [page, hash] = href.replace(/\?step=[a-z-]+/, '').split('#')
          expect(allPages, `${path} links to ${href}`).toContain(page)
          if (page === path && hash) expect(document.getElementById(hash), `${path} ${href}`).not.toBeNull()
        }
        else expect(href).toMatch(/^https:/)
      }
    })
  })
}
