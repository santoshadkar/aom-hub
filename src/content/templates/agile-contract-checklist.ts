import type { Template } from '@/schema'

export default {
  id: 'agile-contract-checklist',
  name: 'Agile contract checklist',
  purpose: 'Questions to settle before signing an agreement for agile work. It supports legal advice and does not replace it.',
  fields: [
    { label: 'Goal and measures', guidance: 'Is the business outcome stated, with a way to observe it that both parties accept?' },
    { label: 'Commercial model', guidance: 'Does the payment model match the uncertainty of the work and share the risk fairly?' },
    { label: 'Scope changes', guidance: 'Can similar items be exchanged without a formal change, and is "similar" defined?' },
    { label: 'Acceptance', guidance: 'Is there a Definition of Done, a time limit for feedback and a rule for when none arrives?' },
    { label: 'Client duties', guidance: 'Are the decision maker, access, data and response times written down?' },
    { label: 'People', guidance: 'Do clauses on named staff and replacement protect the team without freezing it?' },
    { label: 'Results and data', guidance: 'Is it clear who owns the results, the tools, the data and anything made with AI?' },
    { label: 'Exit', guidance: 'Can either party stop with fair notice, and is there a plan for handover?' },
  ],
  orgNotes: {
    service: 'Use it at each bid review, and record any answer that is not acceptable, with the person who agreed to proceed.',
    gcc: 'Use it for outside vendors who work with the centre, together with group procurement and legal colleagues.',
    product: 'Use it for agencies and contractors that support your teams, and check above all the ownership of code and data.',
  },
} satisfies Template
