// @vitest-environment jsdom
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { sameTopicPath } from '@/lib/paths'
import { readStored, writeStored } from '@/lib/storage'
import { open } from './helpers'

const TEAM = 'organisation-team-design'

beforeEach(() => {
  localStorage.clear()
  document.documentElement.className = ''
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

  it('moves focus to a section chosen from the page contents', async () => {
    const { router } = await open('/gcc/risks')
    const contents = screen.getByRole('navigation', { name: 'On this page' })
    await userEvent.setup().click(within(contents).getByRole('link', { name: 'Risks to watch' }))
    expect(router.state.location.hash).toBe('#risks')
    await waitFor(() => expect(document.activeElement?.id).toBe('risks'))
  })

  it('falls back when the other tab lacks the topic', () => {
    expect(sameTopicPath('gcc', '/service/components/not-real')).toBe('/gcc/components')
    expect(sameTopicPath('gcc', '/sources')).toBe('/gcc/overview')
    expect(sameTopicPath('gcc', '/')).toBe('/gcc/overview')
    expect(sameTopicPath('gcc', '/service/roles')).toBe('/gcc/roles')
    for (const s of ['canvas', 'cadence', 'metrics', 'risks', 'assessment', 'roadmap', 'templates', 'builder']) expect(sameTopicPath('gcc', `/service/${s}`)).toBe(`/gcc/${s}`)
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

describe('roles page', () => {
  it('shows one role with only its own activities', async () => {
    await open('/service/roles')
    const table = screen.getByRole('table')
    const rows = () => within(table).getAllByRole('row').length - 1
    expect(rows()).toBe(11)
    await userEvent.setup().selectOptions(screen.getByRole('combobox', { name: 'Show' }), 'competency')
    expect(within(table).getAllByRole('columnheader')).toHaveLength(2)
    expect(rows()).toBe(3)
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
