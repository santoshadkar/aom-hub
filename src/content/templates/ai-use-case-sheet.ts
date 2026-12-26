import type { Template } from '@/schema'

export default {
  id: 'ai-use-case-sheet',
  name: 'AI use case sheet',
  purpose: 'Describes one intended use of AI, its benefits, its limits and the person who stays responsible, before anyone starts to build.',
  fields: [
    { label: 'Problem and user', guidance: 'The problem to solve, for whom, and how it is handled today.' },
    { label: 'Role of AI', guidance: 'What the AI does, and what a person does before and after it.' },
    { label: 'Group of use', guidance: 'Prohibited, permitted with guardrails or allowed, according to your policy.' },
    { label: 'Data and ownership', guidance: 'Which data is used, where it is processed and who owns the result.' },
    { label: 'Possible harm', guidance: 'What could go wrong, for whom, and how serious it would be.' },
    { label: 'Test before use', guidance: 'The real examples, the pass mark and the people who judge the results.' },
    { label: 'Human control', guidance: 'Who reviews, who can stop it and how a user can reach a person.' },
    { label: 'Watch and review', guidance: 'What will be measured in use, by whom, and when the decision is reviewed.' },
  ],
  orgNotes: {
    service: 'Attach the client\'s written consent, and state how any saving is shared.',
    gcc: 'State the countries of use, and which site can stop the system at which hours.',
    product: 'Compare it with a simple solution without AI, and add the expected cost of each result.',
  },
} satisfies Template
