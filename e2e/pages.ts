import { readdirSync } from 'node:fs'
import { expect, type Page } from '@playwright/test'

export const ORGS = ['service', 'gcc', 'product'] as const
/** Read from the content folder, so a new component is tested without a change here. */
export const COMPONENTS = readdirSync('src/content/components/service').map((f) => f.replace(/\.ts$/, ''))

const articles = (org: string) => readdirSync(`src/content/articles/${org}`).map((f) => f.replace(/\.ts$/, ''))

const SECTIONS = [
  'canvas', 'components', 'roles', 'cadence', 'metrics', 'risks', 'assessment', 'roadmap', 'templates',
  'builder', 'builder?step=metrics', 'builder?step=document',
]
export const PAGES = [
  '/', '/sources', '/frameworks', '/glossary', '/compare', '/builder', '/search?q=contract', '/nothing-here',
  ...COMPONENTS.map((c) => `/compare/${c}`),
  ...ORGS.flatMap((o) => [...articles(o).map((a) => `/${o}/${a}`), ...SECTIONS.map((s) => `/${o}/${s}`), ...COMPONENTS.map((c) => `/${o}/components/${c}`)]),
]

/** Sample entries, so that charts, gaps, warnings and long words are on the page during the checks. */
export async function fillIn(page: Page) {
  await page.addInitScript(
    ([orgs, components]) => {
      if (localStorage.getItem('aom-hub:builder-gcc')) return
      const scores = Object.fromEntries(components.map((c, i) => [c, (i % 5) + 1]))
      const answers = Object.fromEntries(
        components.slice(0, 8).map((c, i) => [c, { choice: 'recommended', position: 'A sample position.', owner: i % 2 ? 'Lead' : '', next: 'Next' }]),
      )
      for (const o of orgs) {
        localStorage.setItem(`aom-hub:assessment-${o}`, JSON.stringify(scores))
        localStorage.setItem(`aom-hub:builder-${o}`, JSON.stringify({ details: { name: 'Averyveryverylongnamewithoutspacestotestwrapping', scope: '', author: '' }, answers }))
      }
      localStorage.setItem('aom-hub:framework-answers', JSON.stringify({ org: 'gcc', teams: 'several', work: 'portfolio', regulation: 'high', release: 'rare', involvement: 'monthly' }))
    },
    [[...ORGS], COMPONENTS] as const,
  )
}

/** Waits until the page itself is shown, and not only the frame around it. */
export async function visit(page: Page, path: string) {
  await page.goto(path)
  await page.locator('h1').waitFor()
  await expect(page.locator('[data-loading]')).toHaveCount(0)
  await page.evaluate(() => document.fonts.ready)
}

export const overflow = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
