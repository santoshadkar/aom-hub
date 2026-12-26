import type { Template } from '@/schema'

export default {
  id: 'decision-rights-matrix',
  name: 'Decision rights matrix',
  purpose: 'Lists recurring decisions with one decider, the limits and the expected time, so that work does not wait for permission.',
  fields: [
    { label: 'Decision type', guidance: 'A recurring decision, described with a real example.' },
    { label: 'Decider', guidance: 'One role with the final word, and a deputy for absences.' },
    { label: 'Limits', guidance: 'The amount, risk or scope above which the decision moves to someone else.' },
    { label: 'Must consult', guidance: 'Roles whose advice is required before the decision. Use very few.' },
    { label: 'Must inform', guidance: 'Who needs to know afterwards, and where the decision is recorded.' },
    { label: 'Expected time', guidance: 'How quickly a decision should be made after the question is raised.' },
    { label: 'Review date', guidance: 'When the decider and the limits will be checked against real cases.' },
  ],
  orgNotes: {
    service: 'Separate backlog decisions from commercial ones, and write the limits of the proxy Product Owner here.',
    gcc: 'Mark each type as local, shared or global, and give a date for those that will move to the centre.',
    product: 'Add the cost of reversal for each type, and let teams keep everything that is easy to undo.',
  },
} satisfies Template
