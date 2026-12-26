import type { Template } from '@/schema'

export default {
  id: 'raci',
  name: 'RACI',
  purpose: 'Shows who is responsible, accountable, consulted and informed for the activities that cause confusion today.',
  fields: [
    { label: 'Scope', guidance: 'The team, engagement or product that the table covers, and its date.' },
    { label: 'Activities', guidance: 'Ten to fifteen decisions or activities, written as verbs. Leave out what is already clear.' },
    { label: 'Roles', guidance: 'The roles across the top. Use roles and not names, and keep a separate list of names.' },
    { label: 'Accountable', guidance: 'Exactly one role for each activity. If two seem right, divide the activity.' },
    { label: 'Responsible', guidance: 'The people who do the work. The accountable role may also be responsible.' },
    { label: 'Consulted and informed', guidance: 'Keep both short. Every consulted role adds waiting time.' },
    { label: 'Test cases', guidance: 'Three real situations used to check the table before it is agreed.' },
  ],
  orgNotes: {
    service: 'Include roles from both companies, and attach the agreed version to the statement of work.',
    gcc: 'Add the site to each role name, and prepare one version for during the transfer and one for after it.',
    product: 'Check that most accountable roles sit in the product team and not with senior leaders.',
  },
} satisfies Template
