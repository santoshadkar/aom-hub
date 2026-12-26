import type { Template } from '@/schema'

export default {
  id: 'forum-charter',
  name: 'Forum charter',
  purpose: 'Defines why a regular forum exists and what it decides. If the page is hard to complete, the forum may not be needed.',
  fields: [
    { label: 'Purpose', guidance: 'The one question that this forum answers, and what would go wrong without it.' },
    { label: 'Decisions it can make', guidance: 'The types of decision and their limits. A forum without decisions can usually be a written update.' },
    { label: 'Members', guidance: 'The smallest group that can decide, with one named chair.' },
    { label: 'Inputs', guidance: 'Live data or one-page papers, and how long beforehand they are shared.' },
    { label: 'Rhythm and length', guidance: 'How often it meets, for how long and at what time for each location.' },
    { label: 'Escalation', guidance: 'Where a matter goes if the forum cannot settle it, and within what time.' },
    { label: 'End or review date', guidance: 'When the forum will be stopped unless its members agree to continue it.' },
  ],
  orgNotes: {
    service: 'State which company chairs the forum, and which contract duty it satisfies, if any.',
    gcc: 'State the host site, the voting rights of each site and how meeting hours are shared.',
    product: 'Prefer written decisions, and use the forum for product bets and serious risks only.',
  },
} satisfies Template
