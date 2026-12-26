import type { Template } from '@/schema'

export default {
  id: 'team-charter',
  name: 'Team charter',
  purpose: 'A one-page agreement on why a team exists, what it owns and how it works. Write it with the team, not for them.',
  fields: [
    { label: 'Team name and type', guidance: 'Use a plain name, and say whether the team is stream-aligned, enabling, complicated-subsystem or platform.' },
    { label: 'Purpose', guidance: 'One sentence on whom the team serves and what gets better because it exists.' },
    { label: 'Outcome measures', guidance: 'One to three measures the team can influence, each with its present value and direction.' },
    { label: 'In scope', guidance: 'The services, systems and processes the team owns, including live support.' },
    { label: 'Out of scope', guidance: 'Work that people often assume belongs to this team, and where it should go.' },
    { label: 'Members and skills', guidance: 'Roles, main skills, and any skill held by only one person.' },
    { label: 'Decisions the team makes alone', guidance: 'List real examples, plus the limits beyond which the team must consult.' },
    { label: 'Working rhythm', guidance: 'Regular events, core hours, and how someone outside the team can reach it.' },
    { label: 'Review date', guidance: 'When the team will revisit this charter, ideally within the next two quarters.' },
  ],
  orgNotes: {
    service: 'Add the client name, the statement of work, the client decision maker and what happens to the pod when the contract ends.',
    gcc: 'Add the global value stream, the site of each member, the shared working hours and the two reporting lines.',
    product: 'Add the customer problem, the current discovery questions and the product area whose live support the team provides.',
  },
} satisfies Template
