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
  /** One word, for charts. */
  short: text.max(12),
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

/** Illustrative timings only. `wait` is the time before work on the step begins. */
export const valueStreamSchema = z.strictObject({
  title: text,
  description: prose,
  unit: text,
  steps: z
    .array(z.strictObject({ name: text.max(34), owner: text.max(34), wait: z.number().min(0), active: z.number().positive() }))
    .min(4)
    .max(8),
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
    valueStream: valueStreamSchema.optional(),
  }),
  /** Detail that reads best as a table, such as AI by role or evidence by control. */
  referenceTables: z
    .array(z.strictObject({ title: text, caption: prose, columns: z.array(text).min(2), rows: z.array(z.array(text)).min(4) }))
    .min(1)
    .optional(),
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

/** How the canvas groups the 15 components. Every component appears exactly once. */
export const canvasGroupSchema = z.strictObject({ label: text, componentIds: z.array(slug).min(2).max(4) })

export const canvasSchema = z.strictObject({
  orgId: orgIdSchema,
  title: text,
  execSummary: z.array(prose).min(1).max(3),
  /** The recommended position on each component, in one or two sentences. */
  cells: z.array(z.strictObject({ componentId: slug, position: prose.max(170) })),
})

export const raciSchema = z.strictObject({
  orgId: orgIdSchema,
  title: text,
  execSummary: z.array(prose).min(1).max(3),
  roles: z
    .array(z.strictObject({ id: slug, name: text, short: text.max(18), purpose: prose, decides: prose }))
    .min(6)
    .max(10),
  roleChanges: z.array(z.strictObject({ from: text, to: text, whatChanges: prose })).min(4),
  /** One accountable role per activity, enforced by the shape of the data. */
  activities: z
    .array(
      z.strictObject({
        activity: text,
        accountable: slug,
        responsible: z.array(slug).min(1),
        consulted: z.array(slug),
        informed: z.array(slug),
      }),
    )
    .min(10),
  notes: z.array(prose).min(1),
  sourceIds: z.array(slug),
})

export const cadenceLevelSchema = z.enum(['team', 'group', 'leadership'])

export const cadenceSchema = z.strictObject({
  orgId: orgIdSchema,
  title: text,
  execSummary: z.array(prose).min(1).max(3),
  events: z
    .array(
      z.strictObject({
        id: slug,
        name: text.max(44),
        level: cadenceLevelSchema,
        rhythm: text,
        length: text,
        who: text,
        purpose: prose,
        output: prose,
        /** Weeks of a 13-week quarter in which the event happens. */
        weeks: z.array(z.number().int().min(1).max(13)).min(1),
        /** Working days of a two-week cycle. Leave out for events that do not happen every cycle. */
        cycleDays: z.array(z.number().int().min(1).max(10)).min(1).optional(),
      }),
    )
    .min(8),
  notes: z.array(prose).min(2),
  sourceIds: z.array(slug),
})

export const metricCategorySchema = z.enum(['outcome', 'flow', 'quality', 'delivery', 'team-health'])

export const metricSchema = z.strictObject({
  id: slug,
  name: text,
  category: metricCategorySchema,
  definition: prose,
  howToMeasure: prose,
  /** How the number could mislead or be gamed, and what to read beside it. */
  watchOut: prose,
})

/** Metrics with the same definition everywhere. Each organisation says how it uses them. */
export const sharedMetricSchema = metricSchema.extend({ sourceId: slug })

export const orgMetricsSchema = z.strictObject({
  orgId: orgIdSchema,
  title: text,
  execSummary: z.array(prose).min(1).max(3),
  /** The few to begin with, by metric id. */
  startWith: z.array(z.strictObject({ metricId: slug, why: prose })).min(3).max(6),
  metrics: z.array(metricSchema).min(6),
  sharedNotes: z.array(z.strictObject({ metricId: slug, note: prose })),
  rules: z.array(prose).min(3),
  sourceIds: z.array(slug),
})

export const riskPageSchema = z.strictObject({
  orgId: orgIdSchema,
  title: text,
  execSummary: z.array(prose).min(1).max(3),
  /** Patterns that cross several components. Single-component ones live in the component file. */
  antiPatterns: z
    .array(
      z.strictObject({
        name: text,
        looksLike: prose,
        whyItHappens: prose,
        firstStep: prose,
        componentIds: z.array(slug).min(1).max(3),
      }),
    )
    .min(5),
  risks: z
    .array(
      z.strictObject({
        name: text,
        cause: prose,
        effect: prose,
        earlySign: prose,
        response: prose,
        owner: text,
        componentIds: z.array(slug).min(1).max(2),
      }),
    )
    .min(6),
  notes: z.array(prose).min(2),
})

export const homeSchema = z.strictObject({
  title: text,
  lead: prose,
  definitionHeading: text,
  definition: z.array(prose).min(1),
  selectorHeading: text,
  selectorIntro: prose,
  hybridHeading: text,
  builderHeading: text,
  builderText: prose,
  hybridNote: prose,
})

/** Names of the five levels, shared by all types. The behaviour at each level differs by type. */
export const maturityLevelsSchema = z.array(z.strictObject({ level: z.number().int(), name: text, meaning: prose })).length(5)

export const maturitySchema = z.strictObject({
  orgId: orgIdSchema,
  title: text,
  execSummary: z.array(prose).min(1).max(3),
  items: z.array(
    z.strictObject({
      componentId: slug,
      /** Behaviour at levels 1 to 5, in that order. */
      levels: z.array(prose.max(190)).length(5),
      /** Suggested action from level 1 or 2, and from level 3 or 4. */
      early: prose,
      later: prose,
    }),
  ),
  /** All components, most important first. Decides which gap comes first when scores are equal. */
  priority: z.array(slug),
  priorityReason: prose,
})

export const phaseIdSchema = z.enum(['discover', 'design', 'pilot', 'scale', 'sustain'])

export const roadmapSchema = z.strictObject({
  orgId: orgIdSchema,
  title: text,
  execSummary: z.array(prose).min(1).max(3),
  phases: z
    .array(
      z.strictObject({
        id: phaseIdSchema,
        name: text,
        purpose: prose,
        /** Planning assumption. The reader can change it. */
        weeks: z.number().int().min(1).max(52),
        entry: z.array(prose).min(2),
        activities: z.array(prose).min(4),
        roles: z.array(z.strictObject({ role: text, does: prose })).min(3),
        deliverables: z.array(prose).min(3),
        exit: z.array(prose).min(3),
        risks: z.array(z.strictObject({ risk: prose, response: prose })).min(2),
      }),
    )
    .length(5),
  notes: z.array(prose).min(2),
})

/** What a chosen focus component adds to each phase. {component} and {action} are filled in. */
export const focusActivitiesSchema = z.strictObject({ discover: prose, design: prose, pilot: prose, scale: prose, sustain: prose })

/** The side-by-side view on Home and Compare. One cell per organisation in every row. */
export const comparisonSchema = z.strictObject({
  heading: text,
  intro: prose,
  rows: z.array(z.strictObject({ dimension: text, service: text, gcc: text, product: text })).min(8),
})

export const hybridSchema = z.strictObject({
  id: slug,
  name: text,
  situation: prose,
  /** The tab to read first. */
  startWith: orgIdSchema,
  startWhy: prose,
  /** Components to read in another tab as well. */
  borrow: z.array(z.strictObject({ componentId: slug, orgId: orgIdSchema, why: prose })).min(3),
  tensions: z.array(prose).min(2),
  firstStep: prose,
})

export const glossaryTermSchema = z.strictObject({
  id: slug,
  term: text,
  definition: prose,
  /** The component that explains the idea in depth. */
  componentId: slug.optional(),
  sourceId: slug.optional(),
})

export const selectorQuestionSchema = z.strictObject({
  id: slug,
  question: text,
  help: prose,
  options: z.array(z.strictObject({ id: slug, label: text })).min(3),
})

/** Whether and why an answer speaks for (above 0) or against (below 0) a choice. */
const fitSchema = z.strictObject({
  question: slug,
  answer: slug,
  score: z.number().int().min(-4).max(4).refine((n) => n !== 0),
  reason: prose,
})

export const frameworkSchema = z.strictObject({
  id: slug,
  name: text,
  /** Layers are chosen separately. A reference entry is described but never recommended. */
  layer: z.enum(['team', 'scale', 'reference']),
  kind: z.enum(['Framework', 'Method', 'Thinking model', 'Example to adapt', 'Our combination']),
  summary: prose,
  keyIdeas: z.array(prose).min(3),
  suits: z.array(prose).min(2),
  doesNotSuit: z.array(prose).min(2),
  startWith: prose,
  /** Versions of the same framework that are offered side by side. */
  editions: z.array(z.strictObject({ name: text, description: prose, chooseWhen: prose })).min(2).optional(),
  fit: z.array(fitSchema),
  /** Answers that rule the choice out completely. */
  ruledOutBy: z.array(z.strictObject({ question: slug, answer: slug, reason: prose })),
  sourceIds: z.array(slug),
})

export type OrgId = z.infer<typeof orgIdSchema>
export type Source = z.infer<typeof sourceSchema>
export type Org = z.infer<typeof orgSchema>
export type ComponentDef = z.infer<typeof componentDefSchema>
export type ComponentContent = z.infer<typeof componentContentSchema>
export type TeamKind = z.infer<typeof teamKindSchema>
export type Interaction = z.infer<typeof interactionSchema>
export type TeamDiagram = z.infer<typeof teamDiagramSchema>
export type ValueStream = z.infer<typeof valueStreamSchema>
export type CanvasGroup = z.infer<typeof canvasGroupSchema>
export type Canvas = z.infer<typeof canvasSchema>
export type Raci = z.infer<typeof raciSchema>
export type CadenceLevel = z.infer<typeof cadenceLevelSchema>
export type Cadence = z.infer<typeof cadenceSchema>
export type MetricCategory = z.infer<typeof metricCategorySchema>
export type Metric = z.infer<typeof metricSchema>
export type SharedMetric = z.infer<typeof sharedMetricSchema>
export type OrgMetrics = z.infer<typeof orgMetricsSchema>
export type RiskPage = z.infer<typeof riskPageSchema>
export type MaturityLevel = z.infer<typeof maturityLevelsSchema>[number]
export type Maturity = z.infer<typeof maturitySchema>
export type PhaseId = z.infer<typeof phaseIdSchema>
export type Roadmap = z.infer<typeof roadmapSchema>
export type FocusActivities = z.infer<typeof focusActivitiesSchema>
export type Comparison = z.infer<typeof comparisonSchema>
export type Hybrid = z.infer<typeof hybridSchema>
export type GlossaryTerm = z.infer<typeof glossaryTermSchema>
export type SelectorQuestion = z.infer<typeof selectorQuestionSchema>
export type Framework = z.infer<typeof frameworkSchema>
export type Template = z.infer<typeof templateSchema>
export type Block = z.infer<typeof blockSchema>
export type Article = z.infer<typeof articleSchema>
export type Home = z.infer<typeof homeSchema>
