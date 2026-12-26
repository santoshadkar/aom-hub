// @vitest-environment jsdom
import { fireEvent, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { COMPONENTS } from '@/lib/content'
import { toSaveFile } from '@/lib/saveFile'
import { open } from './helpers'

const KEY = 'aom-hub:assessment-service'
const all = (level: number) => Object.fromEntries(COMPONENTS.map((c) => [c.id, level]))
const saved = (key = KEY) => JSON.parse(localStorage.getItem(key) ?? 'null')
const file = (text: string) => new File([text], 'x.json', { type: 'application/json' })

beforeEach(() => localStorage.clear())

describe('assessment', () => {
  it('saves a score, shows the gap and keeps tabs apart', async () => {
    const user = userEvent.setup()
    await open('/service/assessment')
    await user.click(within(screen.getByRole('group', { name: /^4\. Roles/ })).getByRole('radio', { name: /^2\. Developing/ }))
    expect(saved()).toEqual({ 'roles-decision-rights': 2 })
    expect(screen.getByRole('heading', { name: 'Your largest gap' })).toBeTruthy()
    expect(screen.getByRole('img', { name: /1 of 15/ })).toBeTruthy()

    await user.click(within(screen.getByRole('navigation', { name: 'Organisation types' })).getByRole('link', { name: /GCC/ }))
    await screen.findByRole('heading', { level: 1, name: /capability centre/ })
    expect(screen.queryAllByRole('radio', { checked: true })).toHaveLength(0)
    expect(saved('aom-hub:assessment-gcc')).toBeNull()
  })

  it('draws the shape only when every component has a score', async () => {
    localStorage.setItem(KEY, JSON.stringify({ metrics: 3 }))
    const first = await open('/service/assessment')
    const shapes = () => screen.getByRole('img', { name: /Radar/ }).querySelectorAll('polygon[fill-opacity]').length
    expect(shapes()).toBe(0)
    first.unmount()
    localStorage.setItem(KEY, JSON.stringify(all(3)))
    await open('/service/assessment')
    expect(shapes()).toBe(1)
    expect(screen.getByRole('heading', { name: 'Your top 3 gaps' })).toBeTruthy()
  })

  it('imports, undoes, clears and refuses a wrong file', async () => {
    const user = userEvent.setup()
    localStorage.setItem(KEY, JSON.stringify({ metrics: 3 }))
    await open('/service/assessment')
    const input = screen.getByLabelText('Import from JSON')
    await user.upload(input, file(toSaveFile('assessment', 'service', { ...all(4), unknown: 2 })))
    // Reading the file is asynchronous, so wait for the button and not only for the stored value.
    await user.click(await screen.findByRole('button', { name: 'Undo' }))
    expect(saved()).toEqual({ metrics: 3 })
    await user.upload(input, file(toSaveFile('assessment', 'gcc', all(4))))
    await screen.findByText(/another organisation type/)
    expect(saved()).toEqual({ metrics: 3 })
    await user.click(screen.getByRole('button', { name: 'Clear all' }))
    expect(saved()).toEqual({})
    await user.click(screen.getByRole('button', { name: 'Undo' }))
    expect(saved()).toEqual({ metrics: 3 })
  })

  it('exports a file that names its type, and warns when storage is blocked', async () => {
    const user = userEvent.setup()
    localStorage.setItem(KEY, JSON.stringify({ metrics: 3 }))
    await open('/service/assessment')
    let blob: Blob | undefined
    let name = ''
    URL.createObjectURL = (b) => { blob = b as Blob; return 'blob:x' }
    URL.revokeObjectURL = () => {}
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (this: HTMLAnchorElement) { name = this.download })
    await user.click(screen.getByRole('button', { name: 'Export as JSON' }))
    click.mockRestore()
    expect(name).toBe('aom-hub-assessment-service.json')
    expect(blob!.size).toBeGreaterThan(50)

    const set = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('full') })
    await user.click(screen.getAllByRole('radio', { name: /^1\. Starting/ })[0]!)
    set.mockRestore()
    expect(screen.getByText(/did not save the last change/)).toBeTruthy()
  })
})

describe('roadmap', () => {
  it('starts from the assessment gaps and accepts another choice', async () => {
    const user = userEvent.setup()
    localStorage.setItem(KEY, JSON.stringify({ ...all(4), metrics: 1, 'tools-data': 1, 'ai-enablement': 1 }))
    await open('/service/roadmap')
    const box = (name: string) => screen.getByRole<HTMLInputElement>('checkbox', { name })
    expect(box('Metrics').checked && box('Tools and data').checked && box('AI enablement').checked).toBe(true)
    expect(box('Governance').disabled).toBe(true)
    await user.click(box('Metrics'))
    await user.click(box('Governance'))
    expect(saved('aom-hub:roadmap-service').focus).toEqual(['tools-data', 'ai-enablement', 'governance'])
    expect(screen.getAllByText(/Design "Governance" for the pilot/)).toHaveLength(1)
  })

  it('recalculates with new durations and dates, and ignores impossible ones', async () => {
    const user = userEvent.setup()
    await open('/product/roadmap')
    const weeks = screen.getByRole<HTMLInputElement>('spinbutton', { name: 'Discover' })
    await user.clear(weeks)
    expect(saved('aom-hub:roadmap-product')).toBeNull()
    expect(weeks.getAttribute('aria-invalid')).toBe('true')
    await user.type(weeks, '10')
    fireEvent.change(screen.getByLabelText(/Start date/), { target: { value: '2027-01-04' } })
    expect(saved('aom-hub:roadmap-product')).toEqual({ start: '2027-01-04', weeks: { discover: 10 } })
    const timeline = screen.getByRole('region', { name: 'Timeline' })
    expect(timeline.textContent).toContain('4 Jan 2027 to 14 Mar 2027 (10 weeks)')
    await user.clear(weeks)
    await user.tab()
    expect(weeks.value).toBe('10')
  })
})
