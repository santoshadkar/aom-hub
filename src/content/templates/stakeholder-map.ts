import type { Template } from '@/schema'

export default {
  id: 'stakeholder-map',
  name: 'Stakeholder map',
  purpose: 'Shows who is affected by the change, what they may gain or lose and who will speak with them. Keep it private and kind.',
  fields: [
    { label: 'Person or group', guidance: 'Who is affected, or can help or stop the change.' },
    { label: 'What they care about', guidance: 'Their goals and worries, checked with them where possible.' },
    { label: 'Gain and loss', guidance: 'What becomes better for them, and what they must give up.' },
    { label: 'Present position', guidance: 'Supportive, undecided or concerned, with the reason. Not a judgement of the person.' },
    { label: 'What we need from them', guidance: 'The decision, time or example that would help the change.' },
    { label: 'Contact', guidance: 'Who speaks with them, how often and about which topic.' },
    { label: 'Next step', guidance: 'One action with a date, reviewed every month.' },
  ],
  orgNotes: {
    service: 'Cover both companies, including procurement and the client\'s middle managers.',
    gcc: 'Map each site separately, then compare. Include people at headquarters whose role will shrink.',
    product: 'Include founders, early employees and the customers who will notice the change.',
  },
} satisfies Template
