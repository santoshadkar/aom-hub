// @vitest-environment jsdom
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { sameTopicPath } from '@/lib/paths'
import { loadIndex, search, snippet, toTerms } from '@/lib/search'
import { open } from './helpers'

beforeEach(() => localStorage.clear())

describe('framework selector', () => {
  const ANSWERS = [/^GCC: we work/, /^2 to 8 teams/, /^One product or system/, /^Some: regular/, /^Every one to four/, /^Once or twice/]

  it('recommends, explains, remembers and clears', async () => {
    const user = userEvent.setup()
    const first = await open('/frameworks')
    expect(screen.queryByRole('heading', { name: 'Our recommendation' })).toBeNull()
    for (const name of ANSWERS) await user.click(screen.getByRole('radio', { name }))
    const scale = screen.getByRole('region', { name: 'Between teams' })
    expect(within(scale).getByRole('heading', { level: 3 }).textContent).toBe('Nexus')
    for (const part of ['Why it fits your answers', 'What it would not suit', 'What would change this answer'])
      expect(within(scale).getByRole('heading', { name: part })).toBeTruthy()

    first.unmount()
    await open('/frameworks')
    expect(screen.getByRole('heading', { name: 'Our recommendation' })).toBeTruthy()
    await user.click(screen.getByRole('button', { name: 'Clear answers' }))
    expect(screen.queryByRole('heading', { name: 'Our recommendation' })).toBeNull()
  })

  it('ignores damaged saved answers', async () => {
    localStorage.setItem('aom-hub:framework-answers', '{"org":5}')
    await open('/frameworks')
    expect(screen.getByRole('status').textContent).toMatch(/^0 of 6/)
  })
})

describe('search', () => {
  it('finds the right page first, and ignores plural endings', async () => {
    const docs = await loadIndex()
    expect(search(docs, 'agile contract checklist')[0]?.title).toBe('Agile contract checklist')
    expect(search(docs, 'nexus')[0]?.url).toBe('/frameworks#nexus')
    expect(search(docs, 'time zones')[0]?.text.toLowerCase()).toContain('time zones')
    expect(docs.filter((d) => /^(definitions|table|prose|list)\./.test(d.text)).map((d) => d.url)).toEqual([])
    expect(search(docs, 'Working Agreements')[0]?.title).toBe('Working agreement')
    expect(search(docs, 'contracts').length).toBe(search(docs, 'contract').length)
  })

  it('needs every word, filters by type and copes with odd input', async () => {
    const docs = await loadIndex()
    expect(search(docs, 'bench zebra')).toEqual([])
    const gcc = search(docs, 'decision', 'gcc')
    expect(gcc.length).toBeGreaterThan(0)
    expect(gcc.every((d) => !d.org || d.org === 'gcc')).toBe(true)
    for (const q of ['', '   ', '(((', '\\', '.*', 'the']) expect(() => search(docs, q)).not.toThrow()
    expect(toTerms('How do we handle the bench?')).toEqual(['handle', 'bench'])
  })

  it('cuts a snippet around the match', () => {
    const s = snippet(`${'before '.repeat(40)}target ${'after '.repeat(60)}`, 'target')
    expect(s).toContain('target')
    expect(s.length).toBeLessThan(220)
    expect(snippet(`time ${'filler '.repeat(60)}time zones end`, 'time zones')).toContain('time zones')
  })

  it('works from the page and keeps the query in the address', async () => {
    const user = userEvent.setup()
    const { router } = await open('/')
    await user.click(screen.getByRole('link', { name: 'Search' }))
    const box = await screen.findByRole('searchbox')
    await waitFor(() => expect(document.activeElement).toBe(box))
    await user.type(box, 'bench')
    await waitFor(() => expect(screen.getByRole('status').textContent).toMatch(/results$/))
    await waitFor(() => expect(router.state.location.search).toBe('?q=bench'))
    // The filter keeps the text, and a link to an empty search clears it.
    await user.selectOptions(screen.getByRole('combobox'), 'gcc')
    await waitFor(() => expect(router.state.location.search).toBe('?q=bench&org=gcc'))
    await user.click(screen.getByRole('link', { name: 'Search' }))
    await waitFor(() => expect(screen.getByRole<HTMLInputElement>('searchbox').value).toBe(''))
  })
})

describe('compare', () => {
  it('shows all three types and moves between components', async () => {
    const user = userEvent.setup()
    const { router } = await open('/compare/metrics')
    const row = screen.getByRole('region', { name: 'Our recommendation' })
    expect(within(row).getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'Service-based', 'GCC (Global Capability Centre)', 'Product-based',
    ])
    await user.selectOptions(screen.getByRole('combobox'), 'governance')
    await screen.findByRole('heading', { level: 1, name: 'Compare: Governance' })
    expect(router.state.location.pathname).toBe('/compare/governance')
    expect(sameTopicPath('gcc', '/compare/governance')).toBe('/gcc/components/governance')
  })

  it('shows not found for an unknown component', async () => {
    expect((await open('/compare/nothing')).heading.textContent).toBe('Page not found')
  })
})
