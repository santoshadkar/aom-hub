import type { Template } from '@/schema'

export default {
  id: 'skills-matrix',
  name: 'Skills matrix',
  purpose: 'Shows which skills a team has, wants and could lose. It is a planning aid and must not be used to rate people.',
  fields: [
    { label: 'Skills that matter', guidance: 'Eight to twelve skills needed for the team\'s purpose in the next year.' },
    { label: 'Described levels', guidance: 'Three or four levels in plain words, such as learning, working alone and teaching others.' },
    { label: 'Self-assessment', guidance: 'Each person\'s own view, discussed with a lead or a colleague.' },
    { label: 'Wish to grow', guidance: 'Skills that each person would like to develop, whatever the present level.' },
    { label: 'Single points of failure', guidance: 'Skills that only one person holds, and the plan to spread them.' },
    { label: 'Actions', guidance: 'Pairing, training, hiring or a changed scope, each with a date.' },
    { label: 'Privacy', guidance: 'Who can see the matrix, and the promise that it is not used for pay.' },
  ],
  orgNotes: {
    service: 'Add client-facing skills, and compare the matrix with the sales pipeline.',
    gcc: 'Add the product, domain and architecture skills needed for the next transfer.',
    product: 'Keep one matrix for each craft, and include customer research and data skills for everyone.',
  },
} satisfies Template
