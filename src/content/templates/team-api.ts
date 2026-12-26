import type { Template } from '@/schema'

export default {
  id: 'team-api',
  name: 'Team API',
  purpose: 'A short public description of what a team offers and how others work with it, so that routine requests do not need a meeting.',
  fields: [
    { label: 'What we provide', guidance: 'Services, tools or knowledge that other teams can use today.' },
    { label: 'How to request it', guidance: 'One route, with a link to the self-service page or queue. Avoid naming a single person.' },
    { label: 'What to expect', guidance: 'Typical response time, support hours and how urgent issues are handled.' },
    { label: 'Current interactions', guidance: 'For each team you work with: the mode (collaboration, X-as-a-Service or facilitating), the purpose and the end date.' },
    { label: 'What we need from you', guidance: 'Information or access that makes a request quick to complete.' },
    { label: 'Changes ahead', guidance: 'Planned changes that could affect users, and how much notice they will get.' },
    { label: 'How to give feedback', guidance: 'Where users can report problems, and when the team reviews what they said.' },
  ],
  orgNotes: {
    service: 'State which accounts may use the service, how the time is charged, and what may be shared with the client.',
    gcc: 'State cover for each region and which requests can be completed without contacting headquarters.',
    product: 'Link to the usage guide and show how the service roadmap is decided from the needs of product teams.',
  },
} satisfies Template
