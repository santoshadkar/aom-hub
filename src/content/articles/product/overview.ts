import type { Article } from '@/schema'

export default {
  orgId: 'product',
  slug: 'overview',
  order: 1,
  navTitle: 'Overview',
  title: 'Agile operating model for a product company',
  execSummary: [
    'A product company chooses its own direction, so its greatest risk is building the wrong thing well. The model must make learning as routine as delivery.',
    'Growth adds a second challenge: keeping teams independent while the codebase, the customer base and the company all become larger.',
  ],
  sections: [
    { id: 'context', heading: 'Context', blocks: [
      { type: 'prose', paragraphs: [
        'Users and buyers can leave at any time, and they rarely explain why. Evidence from their behaviour matters more than agreement inside the company.',
        'Product management, design and engineering are all in-house. That makes full ownership possible, but only if goals, funding and architecture support it.',
      ] },
    ] },
    { id: 'constraints', heading: 'Constraints to design around', blocks: [
      { type: 'definitions', items: [
        { term: 'Scaling', detail: 'Coordination grows faster than headcount unless boundaries between teams are clear.' },
        { term: 'Technical debt', detail: 'Early shortcuts helped the company to launch. Later they decide how quickly it can change.' },
        { term: 'Discovery versus delivery', detail: 'Pressure to ship crowds out the work that shows whether an idea is worth shipping.' },
        { term: 'Many voices', detail: 'Sales, support, founders and large customers all have requests. Strategy must be clear enough to say no.' },
      ] },
    ] },
    { id: 'target-state', heading: 'Target state', blocks: [
      { type: 'table', caption: 'Moving from a feature plan to outcome ownership', columns: ['Area', 'Early or stalled', 'Healthy at scale'], rows: [
        ['Direction', 'A dated list of features', 'A strategy with a few explicit product bets'],
        ['Teams', 'Split by technical layer', 'Own a customer problem from discovery to live support'],
        ['Funding', 'Approved project by project', 'Lasting teams, reviewed against outcomes'],
        ['Learning', 'Research before a big build', 'Continuous discovery and small experiments'],
        ['Success', 'Features shipped', 'Adoption, retention and revenue impact'],
      ] },
    ] },
  ],
  sourceIds: [],
} satisfies Article
