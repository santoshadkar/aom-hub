# AOM Hub

A web portal for designing an **Agile Operating Model (AOM)** for three types of organisation: service-based firms,
Global Capability Centres (GCCs) and product-based companies.

**Live site:** https://aom-hub-ashy.vercel.app

It is a static site. There is no server, no login and no tracking. What people enter stays in their own browser.

## What it offers

| Area | Where |
| --- | --- |
| Overview, canvas, 15 components, roles and RACI, cadence, metrics, risks | In each organisation tab |
| Maturity assessment with radar chart and top three gaps | `/<type>/assessment` |
| Roadmap generator with editable durations | `/<type>/roadmap` |
| Templates to copy or download | `/<type>/templates` |
| Builder: one AOM document, exported as PDF, Markdown or JSON | `/<type>/builder` |
| Framework selector, Compare, glossary, search, sources | In the header |

## Run it

You need Node.js 22.12 or later (or 24).

```
npm install
npm run dev        # http://localhost:3023
```

| Command | What it does |
| --- | --- |
| `npm run validate` | Checks the content only. Use it after each edit |
| `npm test` | Content checks, plus every page with accessibility and link checks |
| `npm run test:e2e` | Tests the production build in a real browser (see below) |
| `npm run build` | Type check, content checks, then the site in `dist/`. Bad content stops the build |
| `npm run preview` | Shows the built site on http://localhost:3023 |

The end-to-end tests use Microsoft Edge. For Google Chrome set `E2E_CHANNEL=chrome`. For Playwright's own browser,
run `npx playwright install chromium` and set `E2E_CHANNEL` to an empty value.

## Edit the content

All text lives in `src/content`, as typed files. You do not need to change any page code.

| To change | Edit |
| --- | --- |
| A component for one type | `components/<type>/<component>.ts` |
| Overview, canvas, roles, cadence, metrics, risks | `articles/`, `canvas/`, `raci/`, `cadence/`, `metrics/`, `risks/` |
| Maturity levels or roadmap phases | `maturity/<type>.ts`, `roadmap/<type>.ts` |
| Templates | `templates/` |
| Frameworks and their scores | `site/frameworks.ts` and `site/selector.ts` |
| Glossary, Home text, comparison table | `site/` |
| Outside sources and the day they were checked | `sources/index.ts` |

To add a page to a tab, add a file to `articles/<type>/`. It appears in the menu by itself.

After an edit, run `npm run validate`. The checks refuse missing fields, unfinished text, percentages without a source,
retired framework names, links to things that do not exist, and tabs that copy each other. `CLAUDE.md` has the full
content rules.

### Keep the sources current

Open each address in `sources/index.ts` about twice a year, correct what has changed and update `lastVerified`. Known
dates: the NIST AI framework 2.0 draft is open for comment until 8 February 2027, and the EU AI Act rules for listed
high-risk uses start on 2 December 2027.

## Publish it

Every push to the main branch publishes a new version on Vercel. `vercel.json` holds the build settings, the rule that
sends every address to the app, and the security headers.

To check a published site, set `E2E_URL` to its address and run `npx playwright test journeys`.

To publish a copy of your own, import the repository in Vercel. The settings are detected.

Other static hosts work too. They must send unknown addresses to `index.html`, and should send the same headers.

## Accessibility

The goal is WCAG 2.1 level AA. Automatic tests cover every page on a phone and a desktop, in light and dark mode, as
well as keyboard use, a 320 pixel screen, wider text spacing and high contrast mode. Automatic tests cannot find
everything. A review with people who use a screen reader has not been done yet.

## Limits

- Entries exist only in one browser. Export them as JSON to keep them or to move them.
- There is one assessment, one roadmap and one Builder draft for each organisation type at a time.
- Recommendations are professional opinion, and examples are illustrative. The content is not legal, tax or employment
  advice.

## Technology

React, TypeScript, Vite, Tailwind CSS and React Router. Vitest, Playwright and axe-core for tests. See `CLAUDE.md` for
the structure and conventions.
