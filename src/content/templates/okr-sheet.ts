import type { Template } from '@/schema'

export default {
  id: 'okr-sheet',
  name: 'OKR sheet',
  purpose: 'Records one objective and the results that would show it has been met. Keep it to a page and review it often.',
  fields: [
    { label: 'Objective', guidance: 'What should be better by the end of the period, in words that people can remember.' },
    { label: 'Why now', guidance: 'The customer or business problem behind the objective, with the evidence.' },
    { label: 'Key results', guidance: 'Three to five measurable changes, each with a start value, a target and a date.' },
    { label: 'Source of data', guidance: 'Where each number comes from, and who keeps it correct.' },
    { label: 'What we will not do', guidance: 'Work that is postponed so that this objective has a real chance.' },
    { label: 'Owner and contributors', guidance: 'One accountable person and the teams that take part.' },
    { label: 'Review notes', guidance: 'At each check, what changed, what was learned and what happens next.' },
  ],
  orgNotes: {
    service: 'Write one shared objective with the client, and note who supplies the data on each side.',
    gcc: 'Name the business unit that shares the objective, and check that it also appears in that unit\'s plan.',
    product: 'Link the objective to a product bet, and state the customer behaviour that should change.',
  },
} satisfies Template
