import { readFileSync } from 'node:fs'
import { expect, test } from '@playwright/test'
import { visit } from './pages'

test('from "Which organisation are you?" to an exported AOM', async ({ page }) => {
  await visit(page, '/')
  await page.getByRole('main').getByRole('link', { name: /^GCC \(Global/ }).click()
  await expect(page).toHaveURL(/\/gcc\/overview$/)
  await page.getByRole('navigation', { name: /sections$/ }).getByRole('link', { name: 'Builder' }).click()
  await page.getByLabel('Name', { exact: true }).fill('Payments & more')
  await page.getByRole('button', { name: /^Fill empty/ }).click()
  await page.getByRole('button', { name: /^Next: Vision/ }).click()
  await page.getByLabel('Accountable').fill('Head of the GCC')
  await page.getByLabel('Next step').fill('Meet the sponsor')
  await page.getByRole('navigation', { name: 'Builder steps' }).getByRole('link', { name: 'Your document' }).click()
  await expect(page.getByRole('article', { name: 'Document' })).toContainText('1 of 15')

  const download = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Export as Markdown' }).click()
  const file = await download
  expect(file.suggestedFilename()).toBe('agile-operating-model-payments-more-gcc.md')
  const text = readFileSync(await file.path(), 'utf8')
  expect(text).toContain('# Agile Operating Model: Payments & more')
  expect(text).toContain('**Accountable:** Head of the GCC')
  expect(text.match(/^## /gm)!.length).toBeGreaterThanOrEqual(19)

  // The same styles as "Save as PDF" in the print window.
  await page.emulateMedia({ media: 'print' })
  await expect(page.getByRole('button', { name: /Print/ })).toBeHidden()
  await expect(page.getByRole('banner')).toBeHidden()
  const pdf = await page.pdf({ format: 'A4' })
  expect(pdf.subarray(0, 5).toString()).toBe('%PDF-')
  expect(pdf.length).toBeGreaterThan(50_000)
})

test('an assessment is kept, feeds the roadmap, and survives export and import', async ({ page }) => {
  await visit(page, '/service/assessment')
  await page.getByRole('group', { name: /^7\. Portfolio/ }).getByRole('radio', { name: /^1\. Starting/ }).check()
  await page.getByRole('group', { name: /^10\. Metrics/ }).getByRole('radio', { name: /^2\. Developing/ }).check()
  await page.reload()
  await expect(page.getByRole('group', { name: /^7\. Portfolio/ }).getByRole('radio', { name: /^1\. Starting/ })).toBeChecked()

  const download = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Export as JSON' }).click()
  const path = await (await download).path()
  await page.getByRole('button', { name: 'Clear all' }).click()
  await expect(page.getByRole('radio', { checked: true })).toHaveCount(0)
  await page.getByLabel('Import from JSON').setInputFiles({ name: 'a.json', mimeType: 'application/json', buffer: readFileSync(path) })
  await expect(page.getByRole('radio', { checked: true })).toHaveCount(2)

  await page.getByRole('navigation', { name: /sections$/ }).getByRole('link', { name: 'Roadmap' }).click()
  await expect(page.getByRole('checkbox', { name: 'Portfolio and demand management' })).toBeChecked()
  await page.getByLabel(/^Start date/).fill('2027-01-04')
  await page.getByLabel('Discover', { exact: true }).fill('2')
  await expect(page.getByText('4 Jan 2027 to 17 Jan 2027 (2 weeks)')).toBeVisible()
})

test('search finds a topic and opens it at the right section', async ({ page }) => {
  await visit(page, '/')
  await page.getByRole('link', { name: 'Search' }).click()
  await expect(page.getByRole('searchbox')).toBeFocused()
  await page.keyboard.type('agile contract checklist')
  await page.getByRole('main').getByRole('listitem').first().getByRole('link').click()
  await expect(page).toHaveURL(/\/service\/templates#agile-contract-checklist$/)
  await expect(page.locator('#agile-contract-checklist')).toBeInViewport()
})

test('fast typing on a slow computer loses no letters, and Back returns to the search', async ({ page }) => {
  await visit(page, '/search')
  const slow = await page.context().newCDPSession(page)
  await slow.send('Emulation.setCPUThrottlingRate', { rate: 8 })
  const words = 'continuous discovery with customers'
  await page.getByRole('searchbox').pressSequentially(words)
  await expect(page.getByRole('searchbox')).toHaveValue(words)
  await slow.send('Emulation.setCPUThrottlingRate', { rate: 1 })
  await page.getByRole('main').getByRole('listitem').first().getByRole('link').click()
  await expect(page).not.toHaveURL(/search/)
  await page.goBack()
  await expect(page.getByRole('searchbox')).toHaveValue(words)
})

test('the framework selector answers and explains', async ({ page }) => {
  await visit(page, '/frameworks')
  for (const [name, value] of Object.entries({ org: 'service', teams: 'several', work: 'requests', regulation: 'some', release: 'daily', involvement: 'monthly' }))
    await page.locator(`input[name=${name}][value=${value}]`).check()
  await expect(page.getByRole('region', { name: 'For each team' }).getByRole('heading', { level: 3 })).toHaveText('Kanban')
  await expect(page.getByRole('region', { name: 'Between teams' }).getByRole('heading', { level: 3 })).toHaveText('Flight Levels')
})

test('section links reach the section every time, and Back returns', async ({ page }) => {
  await visit(page, '/gcc/risks')
  const contents = page.getByRole('navigation', { name: 'On this page' })
  const top = (id: string) => page.locator(`#${id}`).evaluate((e) => Math.round(e.getBoundingClientRect().top))
  await contents.getByRole('link', { name: 'Risks to watch' }).click()
  await expect.poll(() => top('risks')).toBe(120)
  await page.evaluate(() => scrollTo(0, 0))
  await contents.getByRole('link', { name: 'Anti-patterns' }).click()
  await contents.getByRole('link', { name: 'Risks to watch' }).click()
  await expect.poll(() => top('risks')).toBe(120)
  await page.getByRole('link', { name: 'risk register template' }).click()
  await expect(page).toHaveURL(/templates#risk-register$/)
  await page.goBack()
  await expect.poll(() => top('risks')).toBe(120)
})

test('switching the tab keeps the topic, and the theme is remembered', async ({ page }) => {
  await visit(page, '/service/components/metrics')
  await page.getByRole('navigation', { name: 'Organisation types' }).getByRole('link', { name: 'Product-based' }).click()
  await expect(page).toHaveURL(/\/product\/components\/metrics$/)
  await page.getByRole('button', { name: 'Dark theme' }).click()
  await page.reload()
  await expect(page.locator('html')).toHaveClass(/dark/)
})

test('an open page reloads once when a new version has replaced its files', async ({ page }) => {
  await visit(page, '/')
  let loads = 0
  page.on('load', () => loads++)
  await page.route(/\/assets\/GlossaryPage.*\.js$/, (route) => (loads === 0 ? route.fulfill({ status: 404, body: '' }) : route.continue()))
  await page.getByRole('link', { name: 'Glossary' }).click()
  await expect.poll(() => loads).toBe(1)
  await page.getByRole('link', { name: 'Glossary' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Glossary')
})

test('files that stay missing lead to a clear message and not to a loop', async ({ page }) => {
  await visit(page, '/')
  await page.route(/\/assets\/GlossaryPage.*\.js$/, (route) => route.fulfill({ status: 404, body: '' }))
  await page.getByRole('link', { name: 'Glossary' }).click()
  await page.waitForLoadState('load')
  await page.getByRole('link', { name: 'Glossary' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('This page could not load')
})
