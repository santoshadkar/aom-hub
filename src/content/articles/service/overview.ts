import type { Article } from '@/schema'

export default {
  orgId: 'service',
  slug: 'overview',
  order: 1,
  navTitle: 'Overview',
  title: 'Agile operating model for a service firm',
  execSummary: [
    'A service firm has two systems to balance: the client\'s delivery and its own business. An operating model that serves only one of them will not last.',
    'The central design choice is how far contracts, staffing and client involvement let teams respond to change without putting margin at risk.',
  ],
  sections: [
    { id: 'context', heading: 'Context', blocks: [
      { type: 'prose', paragraphs: [
        'External clients set the goals, own most of the decisions and often own the systems. Your influence depends on what has been agreed in the contract and on the trust earned since then.',
        'Several clients are served at once, and each has a different level of agile experience. One fixed way of working rarely suits all of them, so the model needs a common core and agreed variations.',
      ] },
    ] },
    { id: 'constraints', heading: 'Constraints to design around', blocks: [
      { type: 'definitions', items: [
        { term: 'Billability', detail: 'Time spent on learning, improvement or waiting has to be funded from somewhere. Decide this openly.' },
        { term: 'Client maturity', detail: 'A team cannot work in short cycles if the client reviews and decides in long ones.' },
        { term: 'Bench', detail: 'Gaps between contracts create pressure to break up teams that work well together.' },
        { term: 'Scope change', detail: 'Learning changes scope. A contract that treats each change as an exception makes learning expensive.' },
        { term: 'Product ownership', detail: 'The person who sets priorities usually works for the client and may have little time for the team.' },
      ] },
    ] },
    { id: 'target-state', heading: 'Target state', blocks: [
      { type: 'table', caption: 'From common starting points to the recommended direction', columns: ['Area', 'Often today', 'Aim for'], rows: [
        ['Teams', 'Individuals assigned to projects', 'Pods that stay together within an account'],
        ['Contracts', 'Fixed scope with change requests', 'Agreed outcomes or capacity with clear guardrails'],
        ['Client role', 'Approves at milestones', 'Decides priorities and reviews work every cycle'],
        ['Governance', 'Separate vendor and client reports', 'One joint view of progress, risk and value'],
        ['Success', 'Hours billed and dates met', 'Client value, predictability and a healthy margin'],
      ] },
    ] },
  ],
  sourceIds: [],
} satisfies Article
