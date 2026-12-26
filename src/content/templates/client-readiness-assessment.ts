import type { Template } from '@/schema'

export default {
  id: 'client-readiness-assessment',
  name: 'Client readiness assessment',
  purpose: 'Shows, before you promise a pace, whether the client can take part in the way that the work requires. Fill it in together.',
  fields: [
    { label: 'Client, date and people present', guidance: 'Who took part from both companies, and which work this is about.' },
    { label: 'Product decisions', guidance: 'Who decides on priorities, and how a conflict is settled. Not ready, partly ready or ready, with a recent example.' },
    { label: 'Time from the business', guidance: 'How often users and business staff give feedback. Not ready, partly ready or ready, with a recent example.' },
    { label: 'Speed of answers', guidance: 'How long a normal and an urgent question waits. Not ready, partly ready or ready, with a recent example.' },
    { label: 'Access and environments', guidance: 'How long a new person waits for accounts, tools and test data. Not ready, partly ready or ready, with a recent example.' },
    { label: 'Acceptance and release', guidance: 'How soon finished work is tested, accepted and used. Not ready, partly ready or ready, with a recent example.' },
    { label: 'Contract and procurement', guidance: 'How a change of scope is handled. Not ready, partly ready or ready, with a recent example.' },
    { label: 'Other vendors', guidance: 'How the companies involved are coordinated. Not ready, partly ready or ready, with a recent example.' },
    { label: 'Response to bad news', guidance: 'What happened when the last problem was reported. Not ready, partly ready or ready, with a recent example.' },
    { label: 'Our own readiness', guidance: 'The same areas for your firm, judged honestly in the same meeting.' },
    { label: 'Actions', guidance: 'For the two weakest areas: what will change, who owns it at the client and at your firm, and by when.' },
    { label: 'Effect on the offer', guidance: 'What the result changes in pace, price, contract terms or start date.' },
  ],
  orgNotes: {
    service: 'Complete it before you send a proposal, and again before each renewal.',
    gcc: 'You can use it with a business unit before a slice is transferred to the centre.',
    product: 'You can use it before you build something together with a large customer or a partner.',
  },
} satisfies Template
