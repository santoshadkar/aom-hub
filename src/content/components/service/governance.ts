import type { ComponentContent } from '@/schema'

export default {
  componentId: 'governance',
  orgId: 'service',
  execSummary: [
    'Service engagements often carry two sets of governance, one for the client and one for the firm. Teams then report the same facts twice in different words.',
    'We recommend one joint steering rhythm for each account, based on live delivery data, with guardrails in place of most stage gates.',
    'Keep a common core across clients and record the variations, so that every new client does not mean a new system.',
  ],
  purpose:
    'Protect the client, the firm and the contract with the fewest forums and reports, by agreeing jointly what is watched, who acts, and when a matter must be raised.',
  designQuestions: [
    { question: 'Which reports exist only because the two companies do not share their data?', whyItMatters: 'Shared access to live information can replace many hours of preparing slides.' },
    { question: 'Which approvals does the contract really demand?', whyItMatters: 'Teams often keep gates that no clause requires, because the last project had them.' },
    { question: 'How much variation between clients can we support?', whyItMatters: 'Each special process adds training, tooling and risk that nobody has priced.' },
    { question: 'When does a delivery problem become a contract problem?', whyItMatters: 'Late warnings damage trust. Early ones, given calmly, usually strengthen it.' },
    { question: 'Who sees warning signs across all accounts?', whyItMatters: 'One account in trouble is a delivery matter. The same sign in five accounts is a management matter.' },
  ],
  options: [
    {
      name: 'Follow each client\'s governance',
      description: 'Teams adopt the client\'s forums, stage gates and reports in full.',
      pros: ['Asks little change of the client.', 'Suits clients with strict rules for suppliers.'],
      cons: ['The firm cannot compare or improve its accounts.', 'Teams serving two clients must work in two systems.'],
      bestWhen: 'The client is much larger than you, or its rules cannot be changed.',
    },
    {
      name: 'Joint steering with a common core',
      description: 'Each account uses the same few forums and measures, agreed with the client, plus recorded local additions.',
      pros: ['Both companies look at the same facts.', 'New accounts start faster because the basics are known.'],
      cons: ['Needs the client to give up some existing reports.', 'The firm must resist adding its own extra checks.'],
      bestWhen: 'The relationship is open enough to agree a shared way of working.',
    },
    {
      name: 'Light contract oversight only',
      description: 'The parties meet on service levels, invoices and changes. Delivery is left to the team and its client owner.',
      pros: ['Very little overhead for either side.', 'Leaves the team free to adapt its work.'],
      cons: ['Senior people may hear about trouble too late.', 'Value is rarely discussed, so renewal turns on price.'],
      bestWhen: 'The engagement is small, stable and built on long trust.',
    },
  ],
  recommendedDefault: {
    choice: 'Joint steering with a common core: a team-level review with the client each cycle, a monthly account steering meeting and a quarterly value review.',
    why: 'Three levels are enough to separate delivery, commercial and strategic matters. Sharing the same live data removes most reporting and makes difficult news easier to accept.',
    changeIf: [
      'The client\'s supplier rules are fixed: work within them, and offer your live data as an extra that may replace reports later.',
      'The contract is small: combine the monthly and quarterly meetings.',
      'An account is in serious difficulty: add a short weekly meeting with an end date.',
    ],
  },
  steps: [
    { title: 'List every meeting and report', detail: 'For one account, record who attends or reads each one, how long it takes and what decision it has led to recently.' },
    { title: 'Match them to obligations', detail: 'Mark those that are required by the contract, by law or by client policy. Question all the others.' },
    { title: 'Turn gates into guardrails', detail: 'Replace approval meetings with conditions the team can check itself, such as tests passed and a security scan reviewed.' },
    { title: 'Agree the escalation path', detail: 'Define what is raised, to whom on each side and within what time. Pair each role with a counterpart at the client.' },
    { title: 'Open the live data', detail: 'Give the client direct access to the board and key measures, with a short guide on how to read them.' },
    { title: 'Record the variations', detail: 'Keep one page for each client with the differences from the common core and the reason for each.' },
    { title: 'Look across accounts', detail: 'Once a month, delivery leaders compare early warning signs and move help to where it is needed.' },
  ],
  inputs: [
    'Contract clauses on reporting, approvals and service levels',
    'Client policies for suppliers and for releases',
    'Calendar of current meetings for each account',
    'Recent escalations and how they were resolved',
  ],
  outputs: [
    'Forum map with purpose, members and decisions for each level',
    'Guardrails that teams can check without a meeting',
    'Escalation path with paired contacts in both companies',
    'Register of client variations from the common core',
  ],
  owner: {
    accountable: 'Head of Delivery',
    supportedBy: ['Account leads', 'Client vendor manager', 'Commercial manager', 'Quality lead'],
    note: 'The Head of Delivery owns the common core. Each account lead agrees the local version with the client.',
  },
  templateIds: ['forum-charter', 'decision-rights-matrix'],
  example: {
    illustrative: true,
    title: 'Fewer reports for a parcel client',
    context: 'An account that serves a parcel company has five regular meetings and a 40-page monthly report. The pods spend about two days each month preparing them.',
    body: [
      'A review finds that the contract requires only a service level summary and a monthly meeting. The client\'s managers admit that they read three pages of the report.',
      'Both sides agree on live access to the board, a one-page summary and three forums. A release needs no meeting if it meets six agreed conditions.',
      'The client keeps one special rule: no releases in the two weeks before the winter peak. It goes into the variation register with its reason.',
    ],
  },
  antiPatterns: [
    { name: 'The watermelon report', signal: 'Status is green for months and turns red in the week of the deadline.', response: 'Show trends from live data, and thank people openly for early warnings.' },
    { name: 'Steering by escalation', signal: 'Senior managers meet only when something has already gone wrong.', response: 'Hold the regular meeting when things go well too, and use that time to discuss value.' },
    { name: 'A new system for every client', signal: 'Each account has its own templates, status colours and names for the same event.', response: 'Agree the common core first, and ask for a written reason for each difference.' },
    { name: 'Internal checks nobody mentions', signal: 'The firm adds two internal approvals that the client knows nothing about, and they delay delivery.', response: 'Make them visible, then remove them or build them into the team\'s normal work.' },
  ],
  measures: [
    { name: 'Preparation time', definition: 'Hours each account spends on preparing reports and governance meetings in a month.', readingIt: 'It should fall once the live data is trusted. If not, ask which reader still wants the old report.' },
    { name: 'Early warnings', definition: 'Risks raised with the client before they affected a date, a cost or a service level.', readingIt: 'A higher number can be good news. Compare it with surprises that nobody raised.' },
    { name: 'Escalation response', definition: 'Time from raising a matter to a decision by the right pair of people.', readingIt: 'If certain types are always slow, move that decision to a lower level.' },
  ],
  regulatedNote:
    'A regulated client may have to show how it controls its suppliers. Keep evidence of guardrail checks in a form that the client\'s auditors can read directly.',
  sourceIds: [],
} satisfies ComponentContent
