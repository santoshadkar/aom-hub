import type { Template } from '@/schema'

export default {
  id: 'funding-sheet',
  name: 'Funding sheet',
  purpose: 'Records what a stable team or value stream is funded to achieve, and the rules for changing direction.',
  fields: [
    { label: 'What is funded', guidance: 'The team, pod or value stream, with its size and period.' },
    { label: 'Outcome expected', guidance: 'The result that the money should support, and the measure used.' },
    { label: 'Total cost', guidance: 'People, tools, hosting and shared services, so that comparisons are fair.' },
    { label: 'Freedom to act', guidance: 'Changes that need no new approval, such as reordering or replacing work.' },
    { label: 'Reserved capacity', guidance: 'The part kept for learning, technical health and support.' },
    { label: 'Review rhythm', guidance: 'When results and money are looked at together, and by whom.' },
    { label: 'Conditions to change or stop', guidance: 'Signals that would lead to more, less or no further funding.' },
  ],
  orgNotes: {
    service: 'Add the commercial model, the planned margin and the notice period for both parties.',
    gcc: 'Show which part comes from the site budget and which from a value stream or business unit.',
    product: 'Use one sheet for each product team and a shorter one for each stage of a new bet.',
  },
} satisfies Template
