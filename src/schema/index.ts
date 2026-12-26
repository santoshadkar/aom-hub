/**
 * The content contract. Every file under src/content must satisfy one of these schemas.
 * App code imports only the TYPES from here, so zod stays out of the browser bundle.
 */
import { z } from 'zod'

export const orgIdSchema = z.enum(['service', 'gcc', 'product'])

const text = z.string().trim().min(1)
/** A sentence or more. Stops one-word answers passing as content. */
const prose = z.string().trim().min(20)
const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)
const isoDate = z.iso.date()
const hexColour = z.string().regex(/^#[0-9a-f]{6}$/)

export const sourceSchema = z.strictObject({
  id: slug,
  title: text,
  publisher: text,
  url: z.url({ protocol: /^https$/ }),
  versionOrDate: text,
  lastVerified: isoDate,
  licence: text,
  usedFor: prose,
})

export const orgSchema = z.strictObject({
  id: orgIdSchema,
  order: z.number().int().positive(),
  name: text,
  shortName: text,
  /** Completes "Choose this if...". */
  chooseIf: prose,
  tagline: prose,
  accent: z.strictObject({ light: hexColour, dark: hexColour }),
})

export const componentDefSchema = z.strictObject({
  id: slug,
  order: z.number().int().min(1),
  name: text,
  summary: prose,
})

export const teamKindSchema = z.enum([
  'stream-aligned',
  'enabling',
  'complicated-subsystem',
  'platform',
  'outside',
])
export const interactionSchema = z.enum(['collaboration', 'x-as-a-service', 'facilitating'])

export const teamDiagramSchema = z.strictObject({
  title: text,
  /** Read by screen readers in place of the drawing. */
  description: prose,
  layers: z
    .array(
      z.strictObject({
        label: text,
        nodes: z
          .array(z.strictObject({ id: slug, name: text.max(30), kind: teamKindSchema }))
          .min(1)
          .max(4),
      }),
    )
    .min(2),
  links: z.array(z.strictObject({ from: slug, to: slug, mode: interactionSchema })).min(1),
})

export const componentContentSchema = z.strictObject({
  componentId: slug,
  orgId: orgIdSchema,
  /** The two-minute version for a senior leader. */
  execSummary: z.array(prose).min(1).max(3),
  purpose: prose,
  designQuestions: z.array(z.strictObject({ question: prose, whyItMatters: prose })).min(4),
  options: z
    .array(
      z.strictObject({
        name: text,
        description: prose,
        pros: z.array(prose).min(2),
        cons: z.array(prose).min(2),
        bestWhen: prose,
      }),
    )
    .min(3),
  recommendedDefault: z.strictObject({
    choice: prose,
    why: prose,
    changeIf: z.array(prose).min(2),
  }),
  steps: z.array(z.strictObject({ title: text, detail: prose })).min(5),
  inputs: z.array(prose).min(3),
  outputs: z.array(prose).min(3),
  owner: z.strictObject({ accountable: text, supportedBy: z.array(text).min(1), note: prose }),
  templateIds: z.array(slug).min(1),
  example: z.strictObject({
    illustrative: z.literal(true),
    title: text,
    context: prose,
    body: z.array(prose).min(2),
    diagram: teamDiagramSchema.optional(),
  }),
  antiPatterns: z
    .array(z.strictObject({ name: text, signal: prose, response: prose }))
    .min(4),
  measures: z
    .array(z.strictObject({ name: text, definition: prose, readingIt: prose }))
    .min(3),
  regulatedNote: prose.optional(),
  regionalNote: z.strictObject({ region: text, note: prose }).optional(),
  sourceIds: z.array(slug),
})

export const templateSchema = z.strictObject({
  id: slug,
  name: text,
  purpose: prose,
  fields: z.array(z.strictObject({ label: text, guidance: prose })).min(5),
  /** What each organisation type must add or change. */
  orgNotes: z.strictObject({ service: prose, gcc: prose, product: prose }),
})

export const blockSchema = z.discriminatedUnion('type', [
  z.strictObject({ type: z.literal('prose'), paragraphs: z.array(prose).min(1) }),
  z.strictObject({ type: z.literal('list'), items: z.array(prose).min(2) }),
  z.strictObject({
    type: z.literal('definitions'),
    items: z.array(z.strictObject({ term: text, detail: prose })).min(2),
  }),
  z.strictObject({
    type: z.literal('table'),
    caption: text,
    columns: z.array(text).min(2),
    rows: z.array(z.array(text)).min(1),
  }),
])

/** A page inside an organisation tab. Add a file and it appears in that tab's menu. */
export const articleSchema = z.strictObject({
  orgId: orgIdSchema,
  slug,
  order: z.number().int().positive(),
  navTitle: text,
  title: text,
  execSummary: z.array(prose).min(1).max(3),
  sections: z
    .array(z.strictObject({ id: slug, heading: text, blocks: z.array(blockSchema).min(1) }))
    .min(1),
  sourceIds: z.array(slug),
})

export const homeSchema = z.strictObject({
  title: text,
  lead: prose,
  definitionHeading: text,
  definition: z.array(prose).min(1),
  selectorHeading: text,
  selectorIntro: prose,
  hybridNote: prose,
})

export type OrgId = z.infer<typeof orgIdSchema>
export type Source = z.infer<typeof sourceSchema>
export type Org = z.infer<typeof orgSchema>
export type ComponentDef = z.infer<typeof componentDefSchema>
export type ComponentContent = z.infer<typeof componentContentSchema>
export type TeamKind = z.infer<typeof teamKindSchema>
export type Interaction = z.infer<typeof interactionSchema>
export type TeamDiagram = z.infer<typeof teamDiagramSchema>
export type Template = z.infer<typeof templateSchema>
export type Block = z.infer<typeof blockSchema>
export type Article = z.infer<typeof articleSchema>
export type Home = z.infer<typeof homeSchema>
