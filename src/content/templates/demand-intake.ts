import type { Template } from '@/schema'

export default {
  id: 'demand-intake',
  name: 'Demand intake form',
  purpose: 'A short form for any significant request. It asks about the problem and the cost of waiting, not about the solution.',
  fields: [
    { label: 'Request in one sentence', guidance: 'What is needed and by whom, in plain words.' },
    { label: 'Problem and evidence', guidance: 'What happens today, how often, and how you know.' },
    { label: 'People affected', guidance: 'The number and type of users or customers who feel the problem.' },
    { label: 'Cost of delay', guidance: 'What is lost by waiting a month or a quarter, and any date that truly cannot move.' },
    { label: 'Rough size', guidance: 'Small, medium or large, given by the people who would do the work.' },
    { label: 'Confidence', guidance: 'How sure you are about the value, and what would make you more certain.' },
    { label: 'Decision and reason', guidance: 'Accepted, not now or declined, with one sentence of explanation and a date.' },
  ],
  orgNotes: {
    service: 'Let the client complete it and rank the requests against each other within its own capacity.',
    gcc: 'Record the business unit and the route by which the request arrived, so that hidden routes become visible.',
    product: 'Ask sales and support to describe the customer\'s problem, and attach a note from a real conversation.',
  },
} satisfies Template
