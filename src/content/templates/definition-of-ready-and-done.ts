import type { Template } from '@/schema'

export default {
  id: 'definition-of-ready-and-done',
  name: 'Definition of Ready and Done',
  purpose: 'Describes what makes work clear enough to begin and what makes it truly finished. Keep Ready light and Done strict.',
  fields: [
    { label: 'Ready: need', guidance: 'The user or customer and the problem are clear to the people who will do the work.' },
    { label: 'Ready: size', guidance: 'The item is small enough to finish within a few days or one cycle.' },
    { label: 'Ready: open questions', guidance: 'Known questions are listed, and someone is available to answer them.' },
    { label: 'Done: working and tested', guidance: 'It works in a realistic environment, and the automated checks pass.' },
    { label: 'Done: reviewed and secure', guidance: 'A colleague has reviewed it, and the security and accessibility checks are complete.' },
    { label: 'Done: supported', guidance: 'Monitoring, documents and support information are ready.' },
    { label: 'Done: accepted or measured', guidance: 'The right person has accepted it, or there is a date to check its effect.' },
  ],
  orgNotes: {
    service: 'Add client acceptance and its time limit, and attach the definition to the contract.',
    gcc: 'Agree one version for the whole value stream, so that work means the same at each site.',
    product: 'Add a date for checking results after release, and the removal of temporary switches.',
  },
} satisfies Template
