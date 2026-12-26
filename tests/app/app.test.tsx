// @vitest-environment jsdom
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axe from 'axe-core'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { COMPONENTS, isComponentWritten, ORGS } from '@/lib/content'
import { sameTopicPath } from '@/lib/paths'
import { readStored, writeStored } from '@/lib/storage'
import { routes } from '@/routes'

const TEAM = 'organisation-team-design'

async function open(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  const view = render(<RouterProvider router={router} />)
  const heading = await screen.findByRole('heading', { level: 1 })
  return { router, heading, ...view }
}

beforeEach(() => {
  localStorage.clear()
  document.documentElement.className = ''
})

const pages = [
  '/', '/sources',
  ...ORGS.flatMap((o) => [
    `/${o.id}/overview`, `/${o.id}/components`,
    ...COMPONENTS.filter((c) => isComponentWritten(o.id, c.id)).map((c) => `/${o.id}/components/${c.id}`),
  ]),
]

describe('every page', () => {
  it.each(pages)('%s has no axe violations and no broken internal links', async (path) => {
    const { heading, container } = await open(path)
    expect(heading.textContent).not.toBe('Page not found')
    // Colour contrast needs a real browser; the palette is checked in tests/content.
    const { violations } = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } })
    expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([])
    for (const a of container.querySelectorAll('a')) {
      const href = a.getAttribute('href') ?? ''
      if (href.startsWith('#')) expect(document.getElementById(href.slice(1)), `${path} ${href}`).not.toBeNull()
      else if (href.startsWith('/')) expect(pages, `${path} links to ${href}`).toContain(href)
      else expect(href).toMatch(/^https:/)
    }
  })
})

describe('navigation', () => {
  it('goes from the selector to a component, then keeps the topic when the tab changes', async () => {
    const user = userEvent.setup()
    const { router } = await open('/')
    await user.click(within(screen.getByRole('main')).getByRole('link', { name: /Global Capability Centre/ }))
    await user.click(await screen.findByRole('link', { name: 'The 15 components' }))
    await user.click(await screen.findByRole('link', { name: 'Organisation and team design' }))
    await screen.findByText(/capability centre often mirrors/)
    await user.click(within(screen.getByRole('navigation', { name: 'Organisation types' })).getByRole('link', { name: /Product/ }))
    await screen.findByText(/As a product company grows/)
    expect(router.state.location.pathname).toBe(`/product/components/${TEAM}`)
    await waitFor(() => expect(document.activeElement?.tagName).toBe('H1'))
  })

  it('falls back when the other tab lacks the topic', () => {
    expect(sameTopicPath('gcc', '/service/components/not-real')).toBe('/gcc/components')
    expect(sameTopicPath('gcc', '/sources')).toBe('/gcc/overview')
    expect(sameTopicPath('gcc', '/')).toBe('/gcc/overview')
  })

  it.each(['/nowhere', '/service/nowhere', '/service/components/nowhere', '/a/b/c/d'])('shows not found for %s', async (path) => {
    expect((await open(path)).heading.textContent).toBe('Page not found')
  })
})

describe('theme and storage', () => {
  it('applies and remembers the chosen theme', async () => {
    await open('/')
    await userEvent.setup().click(screen.getByRole('button', { name: 'Dark theme' }))
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(localStorage.getItem('aom-hub:theme')).toBe('"dark"')
  })

  it('survives bad data and blocked storage', () => {
    const isString = (v: unknown): v is string => typeof v === 'string'
    localStorage.setItem('aom-hub:x', '{broken')
    expect(readStored('x', isString, 'fallback')).toBe('fallback')
    localStorage.setItem('aom-hub:x', '5')
    expect(readStored('x', isString, 'fallback')).toBe('fallback')
    const spy = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('full')
    })
    expect(writeStored('x', 1)).toBe(false)
    spy.mockRestore()
  })
})

describe('template', () => {
  it('copies Markdown with the note for this organisation', async () => {
    const user = userEvent.setup()
    await open(`/gcc/components/${TEAM}`)
    await user.click(screen.getByText('Team charter'))
    await user.click(screen.getAllByRole('button', { name: 'Copy as Markdown', hidden: true })[0]!)
    const text = await navigator.clipboard.readText()
    expect(text).toContain('# Team charter')
    expect(text).toContain('two reporting lines')
  })
})
