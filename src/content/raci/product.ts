import type { Raci } from '@/schema'

export default {
  orgId: 'product',
  title: 'Roles and RACI in a product company',
  execSummary: [
    'Most rows end with a product team, because the team has the best information. Senior leaders are accountable for strategy, large bets and pricing.',
    'If your own version gives leaders more than a handful of rows, expect a queue outside their door.',
  ],
  roles: [
    { id: 'cpo', name: 'Chief Product Officer', short: 'CPO', purpose: 'Leads product strategy and the group of product managers.', decides: 'Strategy, active bets and the outcome owned by each team.' },
    { id: 'cto', name: 'Chief Technology Officer', short: 'CTO', purpose: 'Leads engineering, architecture and the reliability of the product.', decides: 'Core technologies, engineering standards and release guardrails.' },
    { id: 'pm', name: 'Product manager', short: 'Product manager', purpose: 'Finds problems worth solving, and acts as Product Owner for the team.', decides: 'What the team works on next, and when to stop.' },
    { id: 'designer', name: 'Product designer', short: 'Designer', purpose: 'Makes the product useful, usable and accessible.', decides: 'How customers interact with the product, within shared standards.' },
    { id: 'eng-lead', name: 'Engineering lead', short: 'Engineering lead', purpose: 'Guides technical choices and technical health in the team.', decides: 'Technical design, and when health work cannot wait.' },
    { id: 'team', name: 'Product team', short: 'Product team', purpose: 'Discovers, builds, releases and supports its part of the product.', decides: 'How to reach the outcome, and how the team works.' },
    { id: 'platform', name: 'Platform group', short: 'Platform', purpose: 'Offers internal services that make the product teams faster.', decides: 'The platform roadmap, based on what teams need.' },
    { id: 'market', name: 'Sales, marketing and support', short: 'Market teams', purpose: 'Bring customer evidence, and prepare the market for changes.', decides: 'Campaigns, sales approach and customer communication.' },
  ],
  roleChanges: [
    { from: 'Feature product manager', to: 'Outcome-focused product manager', whatChanges: 'Is measured on customer behaviour, not on a delivered list.' },
    { from: 'Separate backlog owner', to: 'Product manager who is also Product Owner', whatChanges: 'Customer knowledge and daily choices are joined in one person.' },
    { from: 'Release manager', to: 'Platform engineer', whatChanges: 'Builds safe self-service release tools in place of coordinating release nights.' },
    { from: 'Component architect', to: 'Engineering lead or enabling specialist', whatChanges: 'Helps teams to make good decisions and stops approving their designs.' },
  ],
  activities: [
    { activity: 'Choose company-level bets', accountable: 'cpo', responsible: ['cpo', 'cto'], consulted: ['pm', 'market'], informed: ['team', 'platform'] },
    { activity: 'Propose team objectives', accountable: 'pm', responsible: ['team', 'pm'], consulted: ['cpo', 'eng-lead'], informed: ['market'] },
    { activity: 'Talk with customers every week', accountable: 'pm', responsible: ['pm', 'designer', 'eng-lead'], consulted: ['market'], informed: ['team'] },
    { activity: 'Select the next problem to solve', accountable: 'pm', responsible: ['pm', 'designer', 'eng-lead'], consulted: ['team'], informed: ['cpo', 'market'] },
    { activity: 'Design the customer experience', accountable: 'designer', responsible: ['designer', 'team'], consulted: ['pm', 'eng-lead'], informed: ['market'] },
    { activity: 'Choose the technical design', accountable: 'eng-lead', responsible: ['team'], consulted: ['platform'], informed: ['pm'] },
    { activity: 'Release to customers', accountable: 'team', responsible: ['team'], consulted: [], informed: ['market', 'pm'] },
    { activity: 'Introduce a new core technology', accountable: 'cto', responsible: ['eng-lead'], consulted: ['platform', 'team'], informed: ['cpo'] },
    { activity: 'Change prices or plans', accountable: 'cpo', responsible: ['pm', 'market'], consulted: ['cto'], informed: ['team'] },
    { activity: 'Reserve capacity for technical health', accountable: 'cto', responsible: ['eng-lead'], consulted: ['pm'], informed: ['cpo', 'team'] },
    { activity: 'Set priorities for the platform', accountable: 'platform', responsible: ['platform'], consulted: ['team', 'eng-lead'], informed: ['cto'] },
    { activity: 'Decide to stop a bet', accountable: 'cpo', responsible: ['pm'], consulted: ['cto', 'market'], informed: ['team'] },
  ],
  notes: [
    'In a small company, one person may hold several of these roles. Keep the rows and put the same name in more than one column.',
    'The product manager is accountable for the choice of problem, yet the three team leads make it together. Record disagreements, not only results.',
  ],
  sourceIds: ['scrum-guide-2020'],
} satisfies Raci
