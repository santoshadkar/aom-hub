import type { ComponentContent } from '@/schema'

export default {
  componentId: 'risk-compliance-quality',
  orgId: 'service',
  execSummary: [
    'A service firm answers for other people\'s data, systems and reputation. One leak between two clients can cost more than a year of margin.',
    'We recommend strict separation of client data, a common set of controls in every pod, and evidence that is created by daily work so that a client audit takes hours and not weeks.',
    'Read each contract for its special duties before the first day of work, not before the first audit.',
  ],
  purpose:
    'Protect clients and the firm by building separation, privacy, quality and continuity into the pod\'s normal work, and by keeping proof that any client auditor can follow.',
  designQuestions: [
    { question: 'Which duties in this contract go beyond our normal controls?', whyItMatters: 'Special clauses are often known to the lawyers and unknown to the pod.' },
    { question: 'Can anything from one client reach another by accident?', whyItMatters: 'Shared devices, chat groups and reused files are the usual routes.' },
    { question: 'If the client\'s auditor came tomorrow, what would we show?', whyItMatters: 'Evidence assembled afterwards is expensive and seldom convincing.' },
    { question: 'Who may see the client\'s real customer data, and why?', whyItMatters: 'Most development work does not need it. Access without need is risk without benefit.' },
    { question: 'What happens to the client if we lose a pod or a site for a week?', whyItMatters: 'Clients buy continuity as well as skill, and may be obliged to check it.' },
  ],
  options: [
    {
      name: 'Follow each client\'s rules',
      description: 'Every pod adopts the control system of its client, with no layer from the firm.',
      pros: ['Clients recognise their own rules.', 'No duplicate controls.'],
      cons: ['Quality depends on each client\'s maturity.', 'The firm cannot show a standard of its own.'],
      bestWhen: 'Pods work fully inside the systems of a few strongly controlled clients.',
    },
    {
      name: 'Common baseline plus client extras',
      description: 'The firm sets a small group of controls for all pods. A one-page supplement lists additional duties for each contract.',
      pros: ['A dependable minimum everywhere.', 'New contracts need only the differences.'],
      cons: ['Somebody has to maintain supplements.', 'Overlaps with client controls must be resolved.'],
      bestWhen: 'The firm serves clients in several sectors.',
    },
    {
      name: 'Central assurance team',
      description: 'Specialists inspect every delivery before it goes to a client.',
      pros: ['Independent view for sensitive work.', 'Concentrates scarce expertise.'],
      cons: ['Creates a queue before each release.', 'Pods stop feeling responsible for quality.'],
      bestWhen: 'Reserved for a few deliveries in which failure would be severe.',
    },
  ],
  recommendedDefault: {
    choice: 'A common baseline with a one-page client supplement, and evidence collected automatically from the tools the pod already uses.',
    why: 'The baseline protects the firm across all contracts, and the supplement makes unusual duties visible to the people who must meet them. Evidence from daily work is cheaper and more credible.',
    changeIf: [
      'A client insists on its own complete control system: use it, and check only that nothing in your baseline is missing.',
      'The work involves health, money or safety: add specialist review for the parts with serious consequences.',
      'The firm is very small: begin with separation, access and backups, and grow the baseline from there.',
    ],
  },
  steps: [
    { title: 'Extract the duties', detail: 'With legal counsel, list what the contract demands on data, location, staff checks, reporting and audits.' },
    { title: 'Write the supplement', detail: 'Put the special duties on one page in plain words, and discuss it with the pod in the first week.' },
    { title: 'Separate the clients', detail: 'Use separate storage, access groups and test data. Forbid copying between accounts, and explain why.' },
    { title: 'Make evidence a by-product', detail: 'Record reviews, tests and releases in the tools. Agree with the client that these records will be accepted.' },
    { title: 'Reduce real data', detail: 'Work with invented or masked data, and record every exception with an end date.' },
    { title: 'Rehearse a bad day', detail: 'Once a year for each major account, play through a data incident and the loss of a site, with the client present.' },
  ],
  referenceTables: [
    {
      title: 'Controls and evidence',
      caption: 'A recommended baseline for every pod, and where its proof comes from',
      columns: ['Control', 'What the pod does', 'Evidence'],
      rows: [
        ['Client separation', 'Keeps files, chats and environments apart for each account', 'Access lists, reviewed every month'],
        ['Segregation of duties', 'A colleague reviews and approves each change', 'Review record in the code tool'],
        ['Data privacy', 'Uses masked data unless an exception is approved', 'Register of exceptions with end dates'],
        ['Joining and leaving', 'Gives and removes access on the correct day', 'Dated checklist for each person'],
        ['Service continuity', 'Keeps a tested backup and a second person for each key task', 'Result of the last restore and rehearsal'],
        ['Incident notice', 'Informs the client within the time in the contract', 'Incident log with times'],
      ],
    },
  ],
  inputs: [
    'Contract clauses on security, privacy and audit',
    'Client policies that apply to suppliers',
    'Findings from previous audits and incidents',
    'Map of where client data is stored and used',
  ],
  outputs: [
    'Control baseline for all pods',
    'One-page supplement for each contract',
    'Risk register shared with the client',
    'Tested plan for incidents and continuity',
  ],
  owner: {
    accountable: 'Head of Security and Risk',
    supportedBy: ['Delivery leads', 'Legal counsel', 'Client security contact', 'Competency leads'],
    note: 'The Head of Security and Risk owns the baseline. The delivery lead is accountable for risks inside each engagement, as the RACI shows.',
  },
  templateIds: ['risk-register'],
  example: {
    illustrative: true,
    title: 'An audit before lunch',
    context: 'A firm supports a chain of opticians and also works for one of its competitors. The chain announces a supplier audit.',
    body: [
      'Two years earlier, such an audit had taken three weeks of collecting screenshots. This time the delivery lead opens the access lists, review records and the last restore test directly in the tools.',
      'The auditor asks about the competitor. The pods share no storage, chat groups or test data, and a change of account requires a recorded handover.',
      'One finding remains: two former members still have access to a test system. It is removed during the meeting, and the leaving checklist gains a line.',
    ],
  },
  antiPatterns: [
    { name: 'Real data for convenience', signal: 'A copy of the client\'s customer table is on a laptop because the test data was poor.', response: 'Delete it, report it as the contract requires, and invest a day in good test data.' },
    { name: 'The clause nobody read', signal: 'The pod learns from the auditor that data may not leave a certain country.', response: 'Make the supplement a condition for starting work.' },
    { name: 'Screenshots in a hurry', signal: 'Before each audit, people recreate evidence for the past year.', response: 'Agree with the auditor which tool records count, and stop producing the rest.' },
    { name: 'Quality at the end', signal: 'A central group finds the same faults in every delivery.', response: 'Move that group\'s knowledge into the pods as tests and examples.' },
  ],
  measures: [
    { name: 'Time to answer an audit request', definition: 'Working hours from a client\'s question to complete evidence.', readingIt: 'Long times show which control still depends on memory or manual work.' },
    { name: 'Open exceptions', definition: 'Approved departures from the baseline, with their age and end date.', readingIt: 'Expired exceptions are the most urgent. Extend them only with a new decision.' },
    { name: 'Repeat findings', definition: 'Audit findings that appear again in another account or another year.', readingIt: 'A repeat means that a lesson stayed in one pod. Change the baseline.' },
  ],
  regulatedNote:
    'Clients in regulated sectors stay responsible for work they outsource, and will pass duties on to you. Ask for their supplier requirements before pricing, since they affect cost, location and staffing.',
  sourceIds: ['dora-change-approval'],
} satisfies ComponentContent
