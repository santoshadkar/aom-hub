import type { Template } from '@/schema'

export default {
  id: 'quarterly-planning-agenda',
  name: 'Quarterly planning agenda',
  purpose: 'Guides a planning session that ends with a few shared outcomes, known dependencies and honest capacity.',
  fields: [
    { label: 'Before the session', guidance: 'Drafts to read, data to check and questions to answer in writing at least three days before.' },
    { label: 'Look back', guidance: 'What was achieved and learned in the last quarter, in no more than fifteen minutes.' },
    { label: 'Direction', guidance: 'The outcomes that leaders ask for, with their reasons and the limits.' },
    { label: 'Capacity', guidance: 'The real capacity of each team after holidays, support and learning time.' },
    { label: 'Outcomes and first steps', guidance: 'Each team\'s proposed outcomes and the first piece of work for each one.' },
    { label: 'Dependencies and risks', guidance: 'What teams need from each other, with an owner and a date for every item.' },
    { label: 'Confidence check', guidance: 'How confident each team is, and what would raise its confidence.' },
    { label: 'Decisions and follow-up', guidance: 'What was agreed, what was dropped and when progress will be reviewed.' },
  ],
  orgNotes: {
    service: 'Plan it with the client, and keep commercial topics in a separate conversation.',
    gcc: 'Divide it into short sessions on successive days, and read the drafts from both sites first.',
    product: 'Begin with the results of product bets, and keep the session to half a day.',
  },
} satisfies Template
