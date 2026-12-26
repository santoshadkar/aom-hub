// @vitest-environment jsdom
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, expect, it, vi } from 'vitest'
import { getCanvas } from '@/lib/content'
import { open } from './helpers'

const saved = () => JSON.parse(localStorage.getItem('aom-hub:builder-product') ?? 'null')
beforeEach(() => localStorage.clear())

it('goes from Home to an exported AOM without leaving the portal', async () => {
  const user = userEvent.setup()
  const { router } = await open('/')
  await user.click(screen.getByRole('link', { name: 'Open the Builder' }))
  await user.click(within(await screen.findByRole('main')).getByRole('link', { name: /^Product-based.*Start$/ }))
  await user.type(await screen.findByLabelText('Name'), 'Atlas')
  await user.click(screen.getByRole('button', { name: /^Fill empty components/ }))
  await user.click(screen.getByRole('button', { name: /^Next: Vision/ }))
  expect(router.state.location.search).toBe('?step=vision-strategy-outcomes')
  await waitFor(() => expect(document.activeElement?.tagName).toBe('H1'))
  expect(screen.getByRole<HTMLInputElement>('radio', { name: /^Our recommendation/ }).checked).toBe(true)
  await user.type(screen.getByLabelText('Accountable'), 'Chief Product Officer')
  await user.type(screen.getByLabelText('Next step'), 'Write the page')
  expect(saved().answers['vision-strategy-outcomes']).toMatchObject({ owner: 'Chief Product Officer', next: 'Write the page' })

  await user.selectOptions(screen.getByLabelText(/^Step 2 of 17/), 'document')
  const doc = await screen.findByRole('article', { name: 'Document' })
  expect(within(doc).getByRole('heading', { name: 'Agile Operating Model: Atlas' })).toBeTruthy()
  expect(doc.textContent).toContain('1 of 15')

  let blob: Blob | undefined
  let name = ''
  URL.createObjectURL = (b) => { blob = b as Blob; return 'blob:x' }
  URL.revokeObjectURL = () => {}
  const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (this: HTMLAnchorElement) { name = this.download })
  await user.click(screen.getByRole('button', { name: 'Export as Markdown' }))
  click.mockRestore()
  expect(name).toBe('agile-operating-model-atlas-product.md')
  expect(blob!.size).toBeGreaterThan(5000)

  let printedAs = ''
  window.print = () => { printedAs = document.title }
  await user.click(screen.getByRole('button', { name: 'Print or save as PDF' }))
  expect(printedAs).toBe('Agile Operating Model: Atlas')
})

it('can undo the first draft', async () => {
  const user = userEvent.setup()
  await open('/product/builder')
  await user.type(screen.getByLabelText('Scope'), 'All')
  await user.click(screen.getByRole('button', { name: /^Fill empty components/ }))
  expect(saved().answers.metrics.position).toBe(getCanvas('product')!.cells.find((c) => c.componentId === 'metrics')!.position)
  await user.click(screen.getByRole('button', { name: 'Undo' }))
  expect(saved()).toEqual({ details: { name: '', scope: 'All', author: '' }, answers: {} })
})

it('falls back to the start for an unknown step', async () => {
  const { heading } = await open('/gcc/builder?step=nothing')
  expect(heading.textContent).toBe('Build your operating model')
})
