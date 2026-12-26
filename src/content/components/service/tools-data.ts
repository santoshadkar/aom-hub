import type { ComponentContent } from '@/schema'

export default {
  componentId: 'tools-data',
  orgId: 'service',
  execSummary: [
    'Your people work in as many tools as you have clients. Without a common model behind them, the firm cannot see its own work and people enter everything twice.',
    'We recommend one simple work item model for the firm, mapped to each client\'s tool, with a written agreement on who owns the data and who can still read it when the contract ends.',
    'Use the client\'s tool whenever you can. Double entry is the most common waste in service work.',
  ],
  purpose:
    'Let pods work in the tools that suit each client while the firm keeps a consistent view of flow, quality and risk, and make sure that nobody argues over data when a contract ends.',
  designQuestions: [
    { question: 'Whose tool holds the true state of the work?', whyItMatters: 'If client and firm each keep a version, one of them is always wrong.' },
    { question: 'Which few facts does the firm need from every account?', whyItMatters: 'A short list can be collected automatically. A long one becomes a second job for the pod.' },
    { question: 'What does the contract say about work data, documents and history?', whyItMatters: 'Silence in the contract becomes a dispute at the exit.' },
    { question: 'Can people from one account see the data of another?', whyItMatters: 'A shared workspace with loose permissions can break a confidentiality promise in one click.' },
    { question: 'How long does a new pod member wait for access?', whyItMatters: 'Days without access are paid by somebody, and they set the first impression.' },
  ],
  options: [
    {
      name: 'Work in the client\'s tool',
      description: 'The pod uses the client\'s work tool as the only record. The firm reads what it needs from there.',
      pros: ['One version of the truth, visible to the client.', 'Pods enter each fact only once.'],
      cons: ['Tool settings are outside your control.', 'Access may end on the last day of the contract.'],
      bestWhen: 'The client has a usable tool and allows your people to work in it.',
    },
    {
      name: 'Work in the firm\'s tool',
      description: 'All accounts use the firm\'s own tool, and clients receive guest access or reports.',
      pros: ['Same set-up and reports for all pods.', 'Easy start for new people.'],
      cons: ['Clients may see it as a closed box.', 'Client data sits in your systems, with the duties that brings.'],
      bestWhen: 'Clients have no tool of their own, or buy a finished service.',
    },
    {
      name: 'Connect the two',
      description: 'An automatic link copies agreed fields between the client\'s and the firm\'s tools.',
      pros: ['Each side keeps its usual environment.', 'Good for long engagements with many pods.'],
      cons: ['Connections break and need care.', 'Differences in workflow cause confusing states.'],
      bestWhen: 'The account is large, and both companies must keep records in their own systems.',
    },
  ],
  recommendedDefault: {
    choice: 'Work in the client\'s tool, map its fields to one firm-wide work item model, and collect a handful of facts automatically for the firm.',
    why: 'The client sees everything, the pod enters it once, and the firm still learns across accounts. The mapping takes an hour or two at the start and prevents months of manual reports.',
    changeIf: [
      'The client forbids any export: agree a monthly summary without client details, and note the limit in the contract.',
      'The client has no tool: offer yours, with an export at the end as part of the price.',
      'The contract demands records on your side: connect the tools, and give somebody responsibility for the link.',
    ],
  },
  steps: [
    { title: 'Define the common model', detail: 'Agree a small hierarchy and five or six states that describe work on any account.' },
    { title: 'Map each client\'s tool', detail: 'Write down which client field and state matches which part of your model. Keep the page beside the working agreement.' },
    { title: 'Settle data ownership', detail: 'State in the contract who owns work items, documents and history, what may be copied and what must be deleted at the end.' },
    { title: 'Separate the accounts', detail: 'Give each client its own space and access group. Review the members monthly, and on the day someone leaves the pod.' },
    { title: 'Prepare access before day one', detail: 'List accounts, devices and approvals needed, and start requests as soon as the contract is signed.' },
    { title: 'Automate the few facts', detail: 'Collect start, finish, type and blocked time. Stop any report that repeats what the board already shows.' },
  ],
  referenceTables: [
    {
      title: 'Work item model',
      caption: 'A recommended hierarchy that can be mapped to most client tools',
      columns: ['Level', 'Meaning', 'Who maintains it'],
      rows: [
        ['Engagement outcome', 'The client result that the contract supports', 'Account lead with the client sponsor'],
        ['Release goal', 'A useful step that the client can put into use', 'Client Product Owner'],
        ['Request or story', 'A small piece of value, finished within one cycle', 'Proxy Product Owner'],
        ['Defect', 'Something that does not work as agreed, with its cause', 'Pod'],
        ['Change to terms', 'A decision that affects price, date or scope limits', 'Delivery lead'],
      ],
    },
  ],
  inputs: [
    'Tools and access rules of each client',
    'Contract terms on data, records and confidentiality',
    'Reports that the firm collects at present',
    'Time spent by pods on entering and copying data',
  ],
  outputs: [
    'Firm-wide work item model on one page',
    'Mapping for every client tool in use',
    'Data ownership and exit terms for contracts',
    'Access checklist for joining and leaving a pod',
  ],
  owner: {
    accountable: 'Head of Delivery',
    supportedBy: ['Delivery leads', 'IT and security lead', 'Legal counsel', 'Pod members who know the client tools'],
    note: 'The Head of Delivery owns the model. For each account, the delivery lead owns the mapping and the access list.',
  },
  templateIds: ['tool-data-map'],
  example: {
    illustrative: true,
    title: 'Friday afternoons returned',
    context: 'A pod for a wine importer works in the client\'s tool. Every Friday it copies 40 items into the firm\'s own system for a report.',
    body: [
      'The delivery lead asks who reads the report. The answer is one person, who needs four numbers from it.',
      'Client and firm agree on a small automatic export without customer names. The mapping reveals that "Ready" means "approved by finance" for the client, which explains several late starts.',
      'The Friday copying stops. The next contract contains a paragraph on what each company keeps when the work ends.',
    ],
  },
  antiPatterns: [
    { name: 'Double books', signal: 'The pod updates two boards and spends the weekly meeting explaining the differences.', response: 'Choose one record. Let the other system read from it, or close it.' },
    { name: 'One workspace for everybody', signal: 'People can find documents from clients they never worked for.', response: 'Close the space today, sort access by account and inform the security lead.' },
    { name: 'Forty states', signal: 'The workflow describes each handover, and items spend their days changing columns.', response: 'Keep the few states that change what somebody does next.' },
    { name: 'The locked door at the exit', signal: 'The contract ends, access stops, and nobody can answer a question about last year\'s work.', response: 'Agree the final export at the start, and test it once before it is needed.' },
  ],
  measures: [
    { name: 'Time spent on double entry', definition: 'Hours each week that pod members spend on copying information between systems.', readingIt: 'Ask the pod for an estimate. Anything beyond a few minutes deserves attention.' },
    { name: 'Days until full access', definition: 'Working days between joining a pod and having every permission needed.', readingIt: 'Show it to the client as a shared problem, together with the step that takes longest.' },
    { name: 'Access that should have ended', definition: 'Permissions still active for people who have left an account.', readingIt: 'Any number above zero needs action on the same day.' },
  ],
  sourceIds: [],
} satisfies ComponentContent
