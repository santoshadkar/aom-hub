import type { Article } from '@/schema'

export default {
  orgId: 'gcc',
  slug: 'overview',
  order: 1,
  navTitle: 'Overview',
  title: 'Agile operating model for a capability centre',
  execSummary: [
    'A Global Capability Centre usually begins as a way to add skilled people at a sustainable cost. Its long-term value comes from owning outcomes for the parent company.',
    'The operating model is therefore a shared agreement between two sites. Its hardest part is deciding what headquarters will let go of, and when.',
  ],
  sections: [
    { id: 'context', heading: 'Context', blocks: [
      { type: 'prose', paragraphs: [
        'The customer is internal: business units of the same company, usually in other countries. They judge the centre on responsiveness and understanding as much as on output.',
        'Staff often answer to a local leader and to a global function. Policies, tools and controls come from the parent company, while hiring, culture and employment law are local.',
      ] },
    ] },
    { id: 'constraints', heading: 'Constraints to design around', blocks: [
      { type: 'definitions', items: [
        { term: 'Time zones', detail: 'Shared hours are scarce. Spend them on discussion, and put status and decisions in writing.' },
        { term: 'Decision latency', detail: 'Work stalls when authority sits at a site that is closed for the day.' },
        { term: 'Handoffs', detail: 'Dividing one flow of work between locations adds queues and loses context.' },
        { term: 'Culture', detail: 'People may hesitate to challenge headquarters. Leaders on both sides need to invite it and respond well.' },
        { term: 'Annual cost budget', detail: 'A budget based on headcount rewards size. It says little about the value the centre creates.' },
      ] },
    ] },
    { id: 'target-state', heading: 'Target state', blocks: [
      { type: 'table', caption: 'How the centre\'s position changes as ownership grows', columns: ['Area', 'Cost centre', 'Capability owner'], rows: [
        ['Scope', 'Tasks sent from headquarters', 'Complete slices of a global value stream'],
        ['Product decisions', 'Made remotely and relayed', 'Made locally within agreed limits'],
        ['Funding', 'Headcount in an annual budget', 'Value stream funding shared with business units'],
        ['Leadership', 'Local site management', 'Global roles held by leaders at the centre'],
        ['Success', 'Cost and headcount targets', 'Value delivered to the parent company, and ownership share'],
      ] },
    ] },
  ],
  sourceIds: [],
} satisfies Article
