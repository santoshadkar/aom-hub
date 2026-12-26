import type { ComponentContent } from '@/schema'

export default {
  componentId: 'organisation-team-design',
  orgId: 'service',
  execSummary: [
    'Clients buy outcomes, but most service firms staff projects one person at a time from a shared bench. Every new contract then starts with strangers learning to work together.',
    'We recommend keeping small delivery pods together across contracts for the same client account, and using competency pools to grow skills rather than to assign individuals.',
    'The main cost is some short-term utilisation. The main gain is a team whose delivery record you can use when you estimate the next piece of work.',
  ],
  purpose:
    'Decide how billable people are grouped so that each client gets a team that already works well together, while the firm can still respond when contracts start, grow, shrink or end.',
  designQuestions: [
    { question: 'What stays stable when a contract ends: the pod, the account group or only the competency pool?', whyItMatters: 'Whatever you keep together is where working habits and client knowledge will survive.' },
    { question: 'Which skills does every pod need full time, and which can be shared across accounts?', whyItMatters: 'Sharing a scarce specialist across many pods looks efficient but creates a queue that each client feels as delay.' },
    { question: 'How does the pod connect to client staff, client decision makers and other vendors?', whyItMatters: 'Many dependencies in service work sit outside your own organisation, so they need an agreed contact and response time.' },
    { question: 'Who has the final say on staffing: the account lead, the delivery lead or the competency lead?', whyItMatters: 'Without one answer, people are moved in response to the loudest client and pods never settle.' },
    { question: 'What does the contract say about named people, team size and replacement?', whyItMatters: 'A clause on named resources can prevent sensible team changes, or can protect a pod from being broken up.' },
    { question: 'How many clients can one person serve before switching costs outweigh the billable hours?', whyItMatters: 'Split assignments fill timesheets but slow every client and hide overload.' },
    { question: 'How many systems, client rules and stakeholders does one pod have to keep in mind?', whyItMatters: 'This cognitive load limits a pod long before its hours are full, and no timesheet shows it.' },
  ],
  options: [
    {
      name: 'Project teams from a shared bench',
      description: 'A resource manager builds a new team for each statement of work and releases people when it closes.',
      pros: ['Matches skills closely to each contract at the moment it starts.', 'Keeps idle time low when demand is steady and roles are interchangeable.'],
      cons: ['Each team has to form again, usually while the client is watching.', 'Client knowledge leaves with the people when the contract closes.'],
      bestWhen: 'Work is short, well understood and unlikely to lead to more work with the same client.',
    },
    {
      name: 'Persistent pods inside an account',
      description: 'A cross-functional pod stays with one client account and takes on successive statements of work.',
      pros: ['Delivery history makes estimates and commitments more believable.', 'Client domain knowledge builds up and shortens the start of new work.'],
      cons: ['A gap between contracts leaves a whole pod unbilled, not just one person.', 'The pod can become so close to one client that it stops learning from others.'],
      bestWhen: 'The account has a reasonable pipeline of follow-on work, or a managed service with steady demand.',
    },
    {
      name: 'Pods that move between clients as a unit',
      description: 'The pod is the unit of staffing. When a contract ends, the whole pod moves to another client in the same industry or technology.',
      pros: ['Protects team habits even when an account closes.', 'Lets sales offer a proven team instead of a list of profiles.'],
      cons: ['Contract dates and pod availability rarely line up neatly.', 'Clients who insist on choosing individuals may resist the offer.'],
      bestWhen: 'The firm focuses on a few industries or technologies, so skills transfer from one client to the next.',
    },
    {
      name: 'Blended teams with client staff',
      description: 'Your people and client employees work as one team with one backlog and shared events.',
      pros: ['Removes the handover between vendor and client at team level.', 'Leaves the client better able to run the result afterwards.'],
      cons: ['Accountability for delivery is harder to state in the contract.', 'Different leave rules, tools and access rights slow the start.'],
      bestWhen: 'The client has engineers and a product decision maker who can give the team real time.',
    },
  ],
  recommendedDefault: {
    choice: 'Persistent pods inside an account, supported by competency pools that own hiring, skills and career growth but do not assign individual people to tasks.',
    why: 'It keeps the two things a client pays for, working trust and domain knowledge, without giving up the depth of skill that a pool provides. It also makes delivery easier to forecast, which protects margin on fixed-price work.',
    changeIf: [
      'Most contracts are short and unrelated: move whole pods between clients instead of tying them to an account.',
      'The client wants to build its own capability: choose a blended team and agree an exit plan at the start.',
      'The account is too small to fill a pod: share one pod across two or three small clients with an agreed split of capacity.',
    ],
  },
  steps: [
    { title: 'Map live and likely contracts', detail: 'List each account with its current statements of work, end dates, commercial model and likely follow-on work.' },
    { title: 'Group demand by client value stream', detail: 'Within each account, group the work by the client outcome it supports. Avoid grouping by technology or by contract number.' },
    { title: 'Draw the pods', detail: 'Give each group one pod with the skills to finish work without routine help. If Scrum is used, the Scrum Guide says a team is typically 10 or fewer people.' },
    { title: 'Place the scarce specialists', detail: 'Decide whether each specialist joins a pod, coaches several pods for a limited period or runs a shared service with a published request route.' },
    { title: 'Check the cognitive load', detail: 'Ask each pod to list its systems, client processes, tools and contacts. If nobody can explain the whole list, divide the scope or bring in help.' },
    { title: 'Set the staffing rules', detail: 'Agree the notice period for moving someone, who must approve it and what handover is required. Record how gaps between contracts are funded.' },
    { title: 'Agree the client side of the team', detail: 'Name the client decision maker, the people who give access and the other vendors involved. Write down how quickly each will respond.' },
    { title: 'Check contract wording', detail: 'Ask commercial and legal colleagues whether clauses on named staff, location or team size conflict with the design.' },
    { title: 'Start with one account', detail: 'Try the design on a willing client, review it after a few delivery cycles and adjust the staffing rules before extending it.' },
  ],
  referenceTables: [
    {
      title: 'How much can one pod carry?',
      caption: 'Signs that the cognitive load of a pod is too high, and what to try first',
      columns: ['Sign', 'What is behind it', 'Try first'],
      rows: [
        ['Estimates swing widely for similar work', 'The pod knows parts of the client\'s systems only by name', 'Reduce the number of systems, or plan time to learn them'],
        ['One person joins every client call', 'Knowledge sits in one head', 'Pair on client topics, and rotate the calls'],
        ['The pod follows two sets of rules', 'It serves two clients with different processes', 'Give each client its own pod, or agree on one common process'],
        ['Support work interrupts each day', 'Building and running compete for the same attention', 'Rotate one person for support, or share a service desk'],
        ['New members need months to help', 'Too many tools, exceptions and unwritten rules', 'Write down the exceptions, and remove half of them with the client'],
      ],
    },
  ],
  inputs: [
    'Contract register with end dates, commercial model and staffing clauses',
    'Sales pipeline by account, with a realistic view of likelihood',
    'Skills matrix and current assignments, including split assignments',
    'Feedback from clients on continuity, access and response times',
  ],
  outputs: [
    'Pod map for each account, showing client contacts and other vendors',
    'Charter for every pod and a team API for each shared specialist group',
    'Staffing rules that cover moves, notice, cover and time between contracts',
    'List of contract clauses to change at the next renewal',
  ],
  owner: {
    accountable: 'Head of Delivery',
    supportedBy: ['Account leads', 'Competency leads', 'Resource management', 'Commercial manager'],
    note: 'The Head of Delivery holds the final decision because this role can weigh one client against another. Account leads advise on client need.',
  },
  templateIds: ['team-charter', 'team-api'],
  example: {
    illustrative: true,
    title: 'An insurance client served by two pods',
    context: 'A mid-sized service firm runs three statements of work for one insurance client, staffed by 17 people from four competency pools.',
    body: [
      'The firm groups the work around two client outcomes, claims handling and policy changes, and forms one pod for each. Both pods include analysis, development and testing skills.',
      'A security specialist who had been split across all three contracts becomes a time-limited coach. A test environment group offers its work through a simple request page.',
      'When one statement of work ends, the claims pod moves on to the next claims item in the pipeline. Its members are not returned to the bench.',
    ],
    diagram: {
      title: 'Pods and support for one client account',
      description: 'The client product lead works in collaboration with the claims pod and the policy pod. A security coach facilitates the claims pod. The environments team provides a service to both pods.',
      layers: [
        { label: 'Client', nodes: [{ id: 'client', name: 'Client product lead', kind: 'outside' }] },
        { label: 'Account pods', nodes: [
          { id: 'claims', name: 'Claims pod', kind: 'stream-aligned' },
          { id: 'policy', name: 'Policy changes pod', kind: 'stream-aligned' },
        ] },
        { label: 'Shared support', nodes: [
          { id: 'security', name: 'Security coach', kind: 'enabling' },
          { id: 'environments', name: 'Environments team', kind: 'platform' },
        ] },
      ],
      links: [
        { from: 'client', to: 'claims', mode: 'collaboration' },
        { from: 'client', to: 'policy', mode: 'collaboration' },
        { from: 'security', to: 'claims', mode: 'facilitating' },
        { from: 'environments', to: 'claims', mode: 'x-as-a-service' },
        { from: 'environments', to: 'policy', mode: 'x-as-a-service' },
      ],
    },
  },
  antiPatterns: [
    { name: 'The fractional expert', signal: 'A specialist appears on four client plans at a quarter of their time each, and all four wait for them.', response: 'Give them one main pod, and turn the rest of the demand into short coaching periods or a queued service.' },
    { name: 'Star team for the pitch', signal: 'The people who won the deal are replaced soon after signature by people the client has never met.', response: 'Offer the pod that will do the work, and introduce its members before the contract is signed.' },
    { name: 'Agile pod, waterfall client', signal: 'The pod finishes work every two weeks, but the client reviews it once a quarter.', response: 'Include client review time in the contract and assess client readiness before choosing the cadence.' },
    { name: 'Utilisation as the only design rule', signal: 'People are moved mid-sprint to fill a billing gap on a different account.', response: 'Show the cost of the disruption beside the hours recovered, and require the Head of Delivery to approve such moves.' },
    { name: 'Pool as line of command', signal: 'Pod members take daily direction from a competency lead who is not part of the client work.', response: 'Limit the pool to skills, standards and careers, and let the pod decide who does what.' },
  ],
  measures: [
    { name: 'Pod continuity', definition: 'Share of pod members still in the same pod after a contract renewal or a new statement of work.', readingIt: 'A falling trend suggests staffing rules are being bypassed. Some movement is healthy, so look at the reasons.' },
    { name: 'Time to a working team', definition: 'Days from contract start to the first piece of work the client accepts.', readingIt: 'It should shorten when an existing pod takes on follow-on work. Compare within an account, not between clients.' },
    { name: 'Split assignments', definition: 'Number of people working for more than one pod in the same period.', readingIt: 'Use it to find overloaded specialists and decide which skill to grow next.' },
    { name: 'Waiting on others', definition: 'Time that work items spend blocked by the client, another vendor or a shared specialist.', readingIt: 'Bring the largest cause to the joint steering meeting. It is a system issue, not a pod failing.' },
  ],
  regulatedNote:
    'If the client is regulated, check whether staff need background checks, named access approval or separation from other clients before you move people between pods.',
  sourceIds: ['scrum-guide-2020', 'team-topologies-key-concepts', 'team-topologies-book-2e'],
} satisfies ComponentContent
