import { readFileSync } from 'node:fs'
import { expect, test, type Page } from '@playwright/test'
import { fillIn, overflow, PAGES, visit } from './pages'

const AXE = readFileSync('node_modules/axe-core/axe.min.js', 'utf8')

async function violations(page: Page): Promise<string[]> {
  await page.evaluate(AXE)
  return page.evaluate(async () => {
    // WCAG 2.0 to 2.2, levels A and AA, and axe's own best practices.
    const options = { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] }
    const axe = (window as unknown as { axe: typeof import('axe-core') }).axe
    const { violations } = await axe.run(document, options)
    return violations.map((v) => `${v.id}: ${v.nodes.length} x ${v.nodes[0]?.html.slice(0, 140)}`)
  })
}

/** Nothing may fail, log an error or contact another site. */
function watch(page: Page): string[] {
  const problems: string[] = []
  page.on('console', (m) => m.type() === 'error' && problems.push(`console: ${m.text()}`))
  page.on('pageerror', (e) => problems.push(`error: ${e.message}`))
  page.on('requestfailed', (r) => problems.push(`failed: ${r.url()}`))
  page.on('request', (r) => {
    const { protocol, hostname } = new URL(r.url())
    if (protocol.startsWith('http') && hostname !== 'localhost') problems.push(`outside request: ${r.url()}`)
  })
  return problems
}

const VIEWS = [
  { name: 'phone, light', width: 375, height: 812, colorScheme: 'light' },
  { name: 'desktop, dark', width: 1280, height: 900, colorScheme: 'dark' },
] as const

// Several pages per test: starting a browser context for each one would take longer than the check.
const GROUP = 8
const groups = Array.from({ length: Math.ceil(PAGES.length / GROUP) }, (_, i) => PAGES.slice(i * GROUP, (i + 1) * GROUP))

for (const view of VIEWS)
  test.describe(view.name, () => {
    test.use({ viewport: { width: view.width, height: view.height }, colorScheme: view.colorScheme })
    for (const pages of groups)
      test(`${pages[0]} and ${pages.length - 1} more: no violations, errors or sideways scrolling`, async ({ page }) => {
        await fillIn(page)
        const problems = watch(page)
        for (const path of pages) {
          await visit(page, path)
          expect.soft(await violations(page), path).toEqual([])
          expect.soft(await overflow(page), `${path} scrolls sideways`).toBeLessThanOrEqual(0)
        }
        expect(problems).toEqual([])
      })
  })

/** WCAG 1.4.10: 320 pixels is a 1280 pixel window at 400% zoom. WCAG 1.4.12: readers may widen the text spacing. */
test.describe('zoom and text spacing', () => {
  test.use({ viewport: { width: 320, height: 640 } })
  const samples = PAGES.filter((p) => !/\/components\/|\/compare\//.test(p) || /governance|metrics/.test(p))
  for (let part = 0; part < 4; part++)
    test(`part ${part + 1}`, async ({ page }) => {
      await fillIn(page)
      for (const path of samples.filter((_, i) => i % 4 === part)) {
        await visit(page, path)
        expect.soft(await overflow(page), `${path} at 320 pixels`).toBeLessThanOrEqual(0)
        const cut = await page.evaluate(() => {
          for (const el of document.querySelectorAll<HTMLElement>('body *')) {
            el.style.lineHeight = '1.5'
            el.style.letterSpacing = '0.12em'
            el.style.wordSpacing = '0.16em'
          }
          // Text that is hidden by its own box, apart from boxes that scroll and text for screen readers only.
          return [...document.querySelectorAll<HTMLElement>('main *, header *')]
            .filter((el) => {
              const style = getComputedStyle(el)
              if (el.closest('.sr-only, svg, select, input, textarea') || style.display === 'inline') return false
              return /hidden|clip/.test(style.overflowX + style.overflowY) && (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1)
            })
            .map((el) => el.outerHTML.slice(0, 120))
        })
        expect.soft(cut, `${path} cuts off text`).toEqual([])
        expect.soft(await overflow(page), `${path} with wide spacing`).toBeLessThanOrEqual(0)
      }
    })
})

test.describe('keyboard', () => {
  test('the skip link comes first and leads to the content', async ({ page }) => {
    await visit(page, '/gcc/governance'.replace('governance', 'components/governance'))
    await page.keyboard.press('Tab')
    const skip = page.getByRole('link', { name: 'Skip to content' })
    await expect(skip).toBeFocused()
    await expect(skip).toBeInViewport()
    await page.keyboard.press('Enter')
    await expect(page.locator('#main')).toBeFocused()
  })

  test('every stop is visible, marked and not hidden behind the header', async ({ page }) => {
    for (const path of ['/', '/service/assessment', '/product/builder?step=governance', '/frameworks']) {
      await visit(page, path)
      const seen = new Set<string>()
      for (let i = 0; i < 60; i++) {
        await page.keyboard.press('Tab')
        const stop = await page.evaluate(() => {
          const el = document.activeElement as HTMLElement | null
          if (!el || el === document.body) return null
          // A file field is invisible itself: its label shows the focus.
          const shown = (el.matches('input[type=file]') ? el.closest('label') : el) as HTMLElement
          const box = shown.getBoundingClientRect()
          const header = document.querySelector('header')!
          const style = getComputedStyle(shown)
          return {
            name: el.outerHTML.slice(0, 110),
            marked: style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) >= 1,
            hidden: !header.contains(el) && !el.matches('a[href="#main"]') && (box.bottom <= header.getBoundingClientRect().bottom || box.top >= innerHeight),
          }
        })
        if (!stop) break
        seen.add(stop.name)
        expect.soft(stop, `${path}: ${stop.name}`).toMatchObject({ marked: true, hidden: false })
      }
      expect(seen.size, path).toBeGreaterThan(15)
    }
  })

  test('the small-screen menu opens, leads on and closes', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await visit(page, '/')
    await page.getByLabel('More pages').press('Enter')
    await page.getByRole('link', { name: 'Glossary' }).press('Enter')
    await expect(page.getByRole('heading', { level: 1 })).toBeFocused()
    await expect(page.getByRole('link', { name: 'Glossary' })).toBeHidden()
  })
})

test('information does not depend on colour in forced colours mode', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' })
  await fillIn(page)
  await visit(page, '/gcc/cadence')
  // Backgrounds disappear in this mode, so a mark in the calendar needs something else that stays visible.
  const mark = page.locator('td > span').first()
  await expect(mark).toHaveCSS('forced-color-adjust', 'none')
  // Only the current tab is underlined.
  const tabs = page.getByRole('navigation', { name: 'Organisation types' }).getByRole('link')
  const lines = await tabs.evaluateAll((all) => all.map((a) => getComputedStyle(a).borderBottomColor))
  expect(new Set(lines).size).toBe(2)
  expect(lines[0]).toBe(lines[2])
  await visit(page, '/gcc/roadmap')
  await expect(page.locator('#timeline').locator('xpath=ancestor::section').locator('[style*="width"]').first()).toHaveCSS('forced-color-adjust', 'none')
})
