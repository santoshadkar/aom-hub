import { render, screen } from '@testing-library/react'
import axe from 'axe-core'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it } from 'vitest'
import { COMPONENTS, isComponentWritten, ORGS } from '@/lib/content'
import { routes } from '@/routes'

export async function open(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  const view = render(<RouterProvider router={router} />)
  const heading = await screen.findByRole('heading', { level: 1 })
  return { router, heading, ...view }
}

const orgPages = (id: string) => [
  `/${id}/overview`, `/${id}/canvas`, `/${id}/components`, `/${id}/roles`, `/${id}/cadence`, `/${id}/metrics`, `/${id}/risks`,
  ...COMPONENTS.filter((c) => isComponentWritten(id, c.id)).map((c) => `/${id}/components/${c.id}`),
]
const sharedPages = ['/', '/sources']
const allPages = [...sharedPages, ...ORGS.flatMap((o) => orgPages(o.id))]

/** One test file per group, because Vitest runs files in parallel. */
export function testPages(group: 'shared' | 'service' | 'gcc' | 'product') {
  const pages = group === 'shared' ? sharedPages : orgPages(group)
  describe(`${group} pages`, () => {
    it.each(pages)('%s has no axe violations and no broken internal links', async (path) => {
      const { heading, container } = await open(path)
      expect(heading.textContent).not.toBe('Page not found')
      // Colour contrast needs a real browser; the palette is checked in tests/content.
      const { violations } = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } })
      expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([])
      // A hash link to another page is checked by its path.
      for (const a of container.querySelectorAll('a')) {
        const href = a.getAttribute('href') ?? ''
        if (href.startsWith('#')) expect(document.getElementById(href.slice(1)), `${path} ${href}`).not.toBeNull()
        else if (href.startsWith('/')) expect(allPages, `${path} links to ${href}`).toContain(href.split('#')[0])
        else expect(href).toMatch(/^https:/)
      }
    })
  })
}
