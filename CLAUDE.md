# AOM Hub

Static portal for designing an Agile Operating Model (AOM) for three organisation types: Service-based, GCC and
Product-based. Audience: agile coaches, transformation leads, senior leaders, POs, SMs, delivery managers.
A senior leader should understand a page in two minutes; a coach can drill into full detail.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server on http://localhost:3023 |
| `npm run typecheck` | TypeScript check |
| `npm run validate` | Content checks only (`tests/content`) |
| `npm test` | All tests: content, plus every page rendered with axe and link checks |
| `npm run test:e2e` | Playwright on the production build in Microsoft Edge: journeys, axe on every page, keyboard, zoom, high contrast |
| `npm run build` | Type check, content checks, then build to `dist/`. Bad content fails the build |
| `npm run preview` | Serve `dist/` on port 3023 |

## Stack

React 19, React Router 8 (data router, imported from `react-router`; the DOM `RouterProvider` comes from
`react-router/dom`), Vite 8, TypeScript 7, Tailwind CSS 4 (configured in `src/index.css`), lucide-react.
Dev only: Zod 4, Vitest, Testing Library, Playwright, axe-core. No backend, no login, no runtime network calls, no CDNs.
Do not guess library APIs: check the installed package's types or the official docs.

## Structure

- `src/content/` all content, as typed `.ts` files. Found automatically by `src/lib/content.ts`.
  - `site/components.ts` the 15 component definitions; `site/home.ts` Home text
  - `site/comparison.ts` the side-by-side table and the hybrid cases, used by Home and Compare
  - `site/frameworks.ts` and `site/selector.ts` the framework selector; `site/glossary.ts` terms, alphabetical
  - `components/<org>/<component-id>.ts` one component for one organisation (loaded on demand)
    A component may hold several `referenceTables`, for detail that reads best as a table
  - `articles/<org>/<slug>.ts` a block-based page; adding a file adds it to that tab's menu
  - `canvas/<org>.ts` recommended position on all 15 components; grouping is in `site/canvas.ts`
  - `raci/<org>.ts` roles, activities (one accountable role each) and old-to-new role changes
  - `cadence/<org>.ts` events with the weeks of a quarter and days of a two-week cycle they fall on
  - `metrics/<org>.ts` metrics for one organisation; `metrics/shared.ts` the DORA and Kanban Guide definitions
  - `risks/<org>.ts` anti-patterns that cross components, and risks with early signs and owners
  - `maturity/<org>.ts` five level descriptions, two actions per component and the order that settles ties
  - `roadmap/<org>.ts` the five phases; `site/focus-activities.ts` what a focus component adds to each phase
  - `orgs/`, `templates/`, `sources/index.ts`
- `src/schema/index.ts` Zod schemas, the content contract. App code imports only types from it.
- `src/schema/checks.ts` editorial checks (banned text, similarity, contrast)
- `src/lib/selector.ts` ranks frameworks by the scores in the content file. No advice lives in the code.
- `src/lib/assessment.ts`, `roadmap.ts` gaps and dates, as pure functions. `useSaved.ts` keeps entries in the browser, with undo.
- `src/lib/builder.ts` Builder answers and their status. `aomDocument.ts` turns them into one document as data; the page, the
  printed PDF and the Markdown file are all made from it.
- `src/lib/saveFile.ts` JSON export and import. Everything in an imported file is checked before use.
- `src/lib/search.ts` the search index, built on first use. A new content type must be added to `buildIndex`.
- `src/lib/` content loading, storage, theme, paths. `src/lib/storage.ts` is the only user of localStorage; `scroll.ts` handles jumps to sections.
- `src/components/`, `src/pages/`, `src/routes.tsx` presentation only

## Conventions

- No guidance prose in `.tsx`. Interface labels are fine; anything a coach might edit belongs in `src/content`.
- Adding a component or article must need no UI change. Unwritten components show "(not yet written)" by themselves.
- Schemas for a feature are added in the phase that builds it.
- Accent colours come from `src/content/orgs`. Use the `accent`, `tint`, `ink`, `muted`, `line` colour tokens.
- Diagrams are hand-built SVG with a visible text description. Links join neighbouring rows only.
- Keep each canvas position in step with the recommended default of its component.
- A scrolling box that holds `sr-only` text needs `relative`, or the page overflows on phones.
- Page tests are split by organisation (`tests/app/pages.*.test.tsx`) so that they run in parallel.
- Links inside a page use `<Link to="#id">`, never `<a href="#id">`: plain hash links return to an old scroll position.
- A page that keeps entries per organisation needs `key={org.id}`, or one tab shows the entries of another.
- `tests/content/coverage.test.ts` lists the topics the portal promises. Add a topic there when you add one to the spec.
- Durations are planning assumptions and are labelled as such. The assessment is not a benchmark.
- PDF export is the browser's print window with the print styles in `src/index.css`. Check the result as a real PDF.
- Pages load on demand (`src/routes.tsx`). `src/lib/content.ts` is in the first download: import large content from
  `pageContent.ts`, `templates.ts`, `sources.ts` or `comparison.ts` instead, and only in pages.
- The security policy in `vercel.json` forbids inline scripts and outside requests. The local preview sends it as well.
- A text field keeps its own state. Never feed it from the address: fast typing would lose letters.
- Marks made of plain background need `forced-color-adjust-none`, or they vanish in high contrast mode.
- Meet WCAG 2.1 AA. Check new pages in a real browser at 375px and 1280px, in both themes: jsdom cannot see
  overflow or colour contrast.

## Content rules (strict)

1. No invented statistics, benchmarks, case studies, quotes, book titles or URLs. No source means no figure.
2. Recommendations are labelled as recommendations. Examples are labelled illustrative. No real company or client data.
3. Open the official source before writing about it, then record version or date and `lastVerified` in `sources`.
   - Scrum Guide: November 2020. Kanban Guide: May 2025 (the Open Guide to Kanban is a separate document).
   - SAFe: Core SAFe and AI-Native SAFe sit side by side. Never call the current framework "SAFe 6.0".
   - DORA: change lead time, deployment frequency, failed deployment recovery time, change fail rate, deployment rework rate.
   - WSJF: only SAFe's public introduction has been read. lean.org was offline, so value stream mapping cites no source.
   - Team Topologies: second edition, 2025.
   - Nexus Guide: January 2021. LeSS Rules: November 2024. Scrum@Scale Guide: 2.1, February 2022.
   - AI-Native SAFe was introduced in June 2026. Core SAFe remains supported. Most SAFe articles need a login.
   - The Spotify model is a 2012 snapshot to adapt, not a framework. The selector must never recommend it.
   - NIST AI RMF: 1.0 is current. A 2.0 draft (9 December 2026) is open for comment until 8 February 2027: recheck then.
   - EU AI Act: dates changed with the AI Omnibus (in force 27 July 2026). Listed high-risk uses: 2 December 2027.
   - iso.org blocks automated reading, so no ISO standard is cited.
4. Original summaries in plain English. Do not copy framework text or diagrams. Respect trademarks and licences.
5. Metrics improve the system. Never rank individuals or compare teams by velocity.
6. Each tab is written for its own context. Never copy a tab and rename it: tests fail above 0.1 similarity.
7. GCC content is location-neutral, with `regionalNote` where a region matters. All content is sector-neutral, with
   `regulatedNote` where regulation changes the advice.
8. No long dashes. Short, concrete sentences.

## Build phases

Stop for review after each. Run type check, tests and build, then commit. Do not push or deploy unless asked.

- [x] 1 Shell, routing, theme, schema, Overview pages, Organisation and team design in all tabs
- [x] 2a Components 1, 2, 4 to 7, canvas, RACI
- [x] 2b Components 8 to 11, cadence, metrics
- [x] 2c Components 12 to 15, anti-patterns and risks
- [x] 3 Framework selector, Compare, search, glossary, Home comparison and hybrids
- [x] 4 Maturity assessment (separate level descriptions per organisation type), roadmap generator
- [x] 5 AOM Builder, Markdown and PDF export (print stylesheet), 16 templates
- [x] 6 Accessibility audit, end-to-end tests, performance, README, deployment
