import type { Template } from '@/schema'

export default {
  id: 'working-agreement',
  name: 'Working agreement',
  purpose: 'Records how a team has chosen to work together. The team writes it, and changes it whenever it stops helping.',
  fields: [
    { label: 'How we meet', guidance: 'Events we keep, their purpose, and when it is fine to miss one.' },
    { label: 'How we communicate', guidance: 'Which channel is for what, and how quickly we expect a reply.' },
    { label: 'Focus and availability', guidance: 'Core hours, quiet hours, holidays and cover.' },
    { label: 'How we decide', guidance: 'Which decisions need everyone, and how we act when we disagree.' },
    { label: 'How we handle work', guidance: 'Limits on open work, how we ask for help and how we treat urgent requests.' },
    { label: 'How we use AI tools', guidance: 'What we use them for, what must never be entered and who checks the result.' },
    { label: 'How we give feedback', guidance: 'How we raise a problem with each other, kindly and early.' },
    { label: 'Next review', guidance: 'The date on which we will look at this agreement again.' },
  ],
  orgNotes: {
    service: 'Include the client members of the team, and settle whose holidays and tools apply.',
    gcc: 'Write down the shared hours with headquarters, and which matters are always handled in writing.',
    product: 'State the rhythm the team has chosen, and how it protects time for customers.',
  },
} satisfies Template
