/** The AOM document as data. The page and the Markdown export are both made from it, so they always agree. */
import type { CanvasGroup, ComponentContent, Org } from '@/schema'
import type { Gap } from './assessment'
import { OWN, RECOMMENDED, statusOf, type Build } from './builder'

export type DocBlock =
  | { type: 'text'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'facts'; items: [label: string, value: string][] }
  /** Something the reader still has to decide. */
  | { type: 'gap'; items: string[] }
  | { type: 'heading'; text: string }
export type DocSection = {
  id: string
  title: string
  blocks: DocBlock[]
  /** For print only. */
  newPage?: boolean
  keepTogether?: boolean
}
export type AomDocument = { title: string; facts: [string, string][]; sections: DocSection[] }

export type DocInput = {
  org: Org
  build: Build
  contents: ComponentContent[]
  /** Component id to our short recommended position. */
  suggestions: Map<string, string>
  groups: CanvasGroup[]
  nameOf: (componentId: string) => string
  gaps: Gap[]
  phases: { name: string; when: string; purpose: string }[]
  date: string
}

const UNDECIDED = 'Not decided yet'

function decision(content: ComponentContent, choice: string | undefined): string | undefined {
  if (!choice?.trim()) return undefined
  if (choice === RECOMMENDED) return content.recommendedDefault.choice
  if (choice === OWN) return 'Our own approach, described in the position below.'
  const option = content.options.find((o) => o.name === choice)
  return option ? `${option.name}. ${option.description}` : choice
}

export function buildDocument(input: DocInput): AomDocument {
  const { org, build, contents, suggestions, groups, nameOf, gaps, phases } = input
  const items = contents.map((content) => {
    const answer = build.answers[content.componentId] ?? {}
    return { content, answer, status: statusOf(content, answer, suggestions.get(content.componentId) ?? '') }
  })
  const complete = items.filter((i) => i.status.state === 'complete').length
  const missing = items.reduce((n, i) => n + i.status.missing.length, 0)
  const questions = items.reduce((n, i) => n + i.status.openQuestions.length, 0)
  const position = (id: string) => build.answers[id]?.position?.trim() || UNDECIDED

  const sections: DocSection[] = [
    {
      id: 'doc-summary',
      title: 'Summary',
      blocks: [
        {
          type: 'facts',
          items: [
            ['Components complete', `${complete} of ${items.length}`],
            ['Decisions still missing', String(missing)],
            ['Design questions still open', String(questions)],
          ],
        },
        {
          type: 'text',
          text: 'A component is complete when it has an option, a position, an accountable person or role, and a next step.',
        },
      ],
    },
    {
      id: 'doc-canvas',
      title: 'Operating model on one page',
      newPage: true,
      blocks: groups.flatMap((g): DocBlock[] => [
        { type: 'heading', text: g.label },
        { type: 'facts', items: g.componentIds.map((id) => [nameOf(id), position(id)]) },
      ]),
    },
    ...items.map(({ content, answer, status }, i): DocSection => {
      const answered = content.designQuestions.flatMap((q): [string, string][] => {
        const note = answer.notes?.[q.question]?.trim()
        return note ? [[q.question, note]] : []
      })
      const open = [...status.missing, ...(status.unchanged ? ['The position still uses the standard wording. Adapt it or confirm it'] : [])]
      return {
        id: `doc-${content.componentId}`,
        title: `${i + 1}. ${nameOf(content.componentId)}`,
        newPage: i === 0,
        keepTogether: true,
        blocks: [
          {
            type: 'facts',
            items: [
              ['Purpose', content.purpose],
              ['Chosen option', decision(content, answer.choice) ?? UNDECIDED],
              ['Our position', position(content.componentId)],
              ['Accountable', answer.owner?.trim() || UNDECIDED],
              ['Next step', answer.next?.trim() || UNDECIDED],
            ],
          },
          ...(answered.length ? [{ type: 'heading', text: 'Answers to design questions' }, { type: 'facts', items: answered }] satisfies DocBlock[] : []),
          ...(open.length ? [{ type: 'gap', items: open }] satisfies DocBlock[] : []),
        ],
      }
    }),
  ]

  const withOpenQuestions = items.filter((i) => i.status.openQuestions.length > 0)
  sections.push({
    id: 'doc-open',
    title: 'Open questions',
    newPage: true,
    blocks: withOpenQuestions.length
      ? withOpenQuestions.flatMap(({ content, status }): DocBlock[] => [
          { type: 'heading', text: nameOf(content.componentId) },
          { type: 'list', items: status.openQuestions },
        ])
      : [{ type: 'text', text: 'Every design question has an answer.' }],
  })
  if (gaps.length)
    sections.push({
      id: 'doc-gaps',
      title: 'Largest maturity gaps',
      blocks: gaps.flatMap((g): DocBlock[] => [
        { type: 'heading', text: nameOf(g.componentId) },
        { type: 'facts', items: [[`Today, level ${g.level}`, g.now], [`Next, level ${g.level + 1}`, g.next], ['Suggested action', g.action]] },
      ]),
    })
  if (phases.length)
    sections.push({
      id: 'doc-roadmap',
      title: 'Roadmap',
      blocks: [
        { type: 'text', text: 'Durations are planning assumptions. Move to the next phase when its entry criteria are met.' },
        { type: 'facts', items: phases.map((p) => [`${p.name}: ${p.when}`, p.purpose]) },
      ],
    })
  sections.push({
    id: 'doc-about',
    title: 'About this document',
    blocks: [
      {
        type: 'text',
        text: 'Created with AOM Hub. Purposes, options and suggestions are professional opinion to adapt. They are not legal, tax or employment advice.',
      },
    ],
  })

  const name = build.details.name.trim()
  return {
    title: name ? `Agile Operating Model: ${name}` : 'Agile Operating Model',
    facts: [
      ['Organisation type', org.name],
      ['Scope', build.details.scope.trim() || UNDECIDED],
      ['Prepared by', build.details.author.trim() || 'Not stated'],
      ['Date', input.date],
    ],
    sections,
  }
}

/**
 * Keeps text from changing the structure of the document: no headings, quotes, rules or HTML.
 * Lists that somebody typed on purpose still work.
 */
export const escapeMarkdown = (s: string) =>
  s.replace(/\r\n?/g, '\n').replace(/</g, '&lt;').replace(/^(\s*)(#|>|=+\s*$|-{3,}\s*$|`{3}|~{3})/gm, '$1\\$2')

/** A label and its value. Longer values with line breaks go below the label. */
function factLine([label, value]: [string, string]): string {
  const text = escapeMarkdown(value)
  return text.includes('\n') ? `**${escapeMarkdown(label)}**\n\n${text}` : `**${escapeMarkdown(label)}${/[.?!:]$/.test(label) ? '' : ':'}** ${text}`
}

export function documentToMarkdown(doc: AomDocument): string {
  const facts = (items: [string, string][]) => items.map(factLine).join('\n\n')
  const block = (b: DocBlock): string => {
    switch (b.type) {
      case 'text':
        return escapeMarkdown(b.text)
      case 'heading':
        return `### ${b.text}`
      case 'list':
        return b.items.map((i) => `- ${escapeMarkdown(i)}`).join('\n')
      case 'gap':
        return `**Still open**\n\n${b.items.map((i) => `- [ ] ${escapeMarkdown(i)}`).join('\n')}`
      case 'facts':
        return facts(b.items)
    }
  }
  return [
    `# ${escapeMarkdown(doc.title).replace(/\n/g, ' ')}`,
    facts(doc.facts),
    ...doc.sections.map((s) => [`## ${s.title}`, ...s.blocks.map(block)].join('\n\n')),
  ].join('\n\n') + '\n'
}
