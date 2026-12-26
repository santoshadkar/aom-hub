import type { Template } from '@/schema'

export default {
  id: 'risk-register',
  name: 'Risk register',
  purpose: 'Keeps a short, living list of what could go wrong, who acts and by when. Read it often, and keep it honest.',
  fields: [
    { label: 'Risk', guidance: 'What could happen, because of what, with which effect. One sentence.' },
    { label: 'Early sign', guidance: 'What you would notice first if the risk were becoming real.' },
    { label: 'Likelihood and effect', guidance: 'Low, medium or high for each one, agreed by the people who know the work.' },
    { label: 'Response', guidance: 'Avoid it, reduce it, share it or accept it, and the action chosen.' },
    { label: 'Owner', guidance: 'One person who can act, not a department.' },
    { label: 'Review date', guidance: 'When you will look at it again. Remove risks that have passed.' },
    { label: 'Accepted by', guidance: 'For risks that you live with, who agreed and until when.' },
  ],
  orgNotes: {
    service: 'Share it with the client, and keep commercially sensitive risks in a separate internal list.',
    gcc: 'Use one register for both sites, and state who may accept each level of risk.',
    product: 'Link each risk with its level of care, and with the product bet that it threatens.',
  },
} satisfies Template
