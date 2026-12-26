import type { Template } from '@/schema'

export default {
  id: 'engineering-baseline',
  name: 'Engineering baseline',
  purpose: 'Lists the engineering practices that a team can rely on, how they are proved and which exceptions are allowed.',
  fields: [
    { label: 'Practice', guidance: 'For example peer review, automated tests, dependency scanning or design records.' },
    { label: 'Problem it prevents', guidance: 'The failure or delay that this practice protects against.' },
    { label: 'Minimum level', guidance: 'The smallest version that counts as being in place.' },
    { label: 'Evidence', guidance: 'Where the proof is created automatically, such as a pipeline record.' },
    { label: 'Present state', guidance: 'In place, partly in place or missing, as judged by the team.' },
    { label: 'Exception', guidance: 'Why it does not apply here, who agreed and when it will be reviewed.' },
    { label: 'Next step', guidance: 'The one improvement that the team will make next, and the help it needs.' },
  ],
  orgNotes: {
    service: 'Agree it with the client at the start, and show the cost as part of the price.',
    gcc: 'Use one baseline for all sites, and record every difference in access or tools.',
    product: 'Let the platform group provide each practice as a service that teams can adopt easily.',
  },
} satisfies Template
