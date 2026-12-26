import type { Template } from '@/schema'

export default {
  id: 'metrics-definition-sheet',
  name: 'Metrics definition sheet',
  purpose: 'Defines one measure so clearly that two people would calculate the same figure and know how not to use it.',
  fields: [
    { label: 'Name and question', guidance: 'The measure, and the question that it helps to answer.' },
    { label: 'Exact definition', guidance: 'What is counted, when the clock starts and stops, and what is left out.' },
    { label: 'Source and owner', guidance: 'The system it comes from, and the person who keeps it correct.' },
    { label: 'Partner measure', guidance: 'Another measure that would reveal harm if this one were pushed too far.' },
    { label: 'How to read it', guidance: 'The period, the level of detail and what a change might mean.' },
    { label: 'Not to be used for', guidance: 'Uses that are excluded, such as ranking people or comparing teams.' },
    { label: 'Review date', guidance: 'When you will check whether the measure still leads to decisions.' },
  ],
  orgNotes: {
    service: 'Note whether the measure appears in the contract, and whether the client can see it.',
    gcc: 'Note which site each value depends on, and ask both sites to approve the definition.',
    product: 'Place the measure in the metric tree, and state which belief about customers it rests on.',
  },
} satisfies Template
