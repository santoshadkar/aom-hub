import type { Template } from '@/schema'

export default {
  id: 'hq-gcc-partnership-charter',
  name: 'HQ-GCC partnership charter',
  purpose: 'A short agreement between headquarters and a centre on goals, ownership and behaviour. Both sites write and sign it.',
  fields: [
    { label: 'Shared purpose', guidance: 'Why the partnership exists beyond cost, in two sentences that both sites support.' },
    { label: 'Capabilities owned', guidance: 'What the centre owns now, what comes next and what will remain at headquarters.' },
    { label: 'Decision rights', guidance: 'A link to the matrix, with the decisions that move this year and their dates.' },
    { label: 'Evidence of readiness', guidance: 'The signs that both sites will look at before the next transfer.' },
    { label: 'Response promises', guidance: 'How quickly each site answers questions, by type and by urgency.' },
    { label: 'Working hours', guidance: 'Shared hours, rotation of late or early meetings, and what is handled in writing.' },
    { label: 'Raising a concern', guidance: 'Who can be contacted at each site, and how quickly the matter is discussed.' },
    { label: 'Joint review', guidance: 'Quarterly date, participants and the questions that are asked each time.' },
  ],
  orgNotes: {
    service: 'Useful when your firm works inside a client\'s capability centre. Add the vendor as a third party, with its own promises.',
    gcc: 'Start with this template early. It supports the vision, the decision rights and the governance components.',
    product: 'Useful when a product company opens an engineering site in another location. Focus on whole products for each site.',
  },
} satisfies Template
