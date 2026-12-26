import type { Template } from '@/schema'

export default {
  id: 'location-scorecard',
  name: 'Location scorecard',
  purpose: 'Compares possible locations on evidence, with weights that were agreed before anyone looked at the results.',
  fields: [
    { label: 'Purpose', guidance: 'Which slices this location should own in three years, and which skills they need.' },
    { label: 'Criteria and weights', guidance: 'Skills, room for ownership, shared hours, stability, law and data, continuity, total cost and existing presence. Give each one a weight.' },
    { label: 'Findings for each location', guidance: 'The facts for every criterion, with their source and date.' },
    { label: 'Reasons that would stop it', guidance: 'Legal, tax, data or safety reasons that rule a location out, whatever its score.' },
    { label: 'Total cost over several years', guidance: 'Include setting up, travel, management and people leaving, and not only salaries.' },
    { label: 'Comparison', guidance: 'The weighted result, and how it changes if a weight changes a little.' },
    { label: 'Decision and reasons', guidance: 'The choice, who made it and what was given up.' },
    { label: 'Signs to think again', guidance: 'Changes that would reopen the decision, and the date of the next review.' },
  ],
  orgNotes: {
    service: 'You can use it to choose a delivery centre, or to answer a client who asks where the work will be done.',
    gcc: 'Agree on the weights with headquarters before any city is named, and keep the scorecard with the charter.',
    product: 'You can use it to choose a second engineering location when one city no longer offers the skills you need.',
  },
} satisfies Template
