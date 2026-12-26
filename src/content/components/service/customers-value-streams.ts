import type { ComponentContent } from '@/schema'

export default {
  componentId: 'customers-value-streams',
  orgId: 'service',
  execSummary: [
    'In a service firm, much of the delay happens before a team writes any code: access, approvals, clarifications and client feedback.',
    'We recommend mapping the flow from client need to accepted result with the client in the room, and checking client readiness before promising a pace.',
    'A small catalogue of clear services then lets sales offer what the firm can deliver well.',
  ],
  purpose:
    'Show how value reaches each client across company boundaries, find where it waits, and describe the firm\'s services so that sales, delivery and clients mean the same thing.',
  designQuestions: [
    { question: 'Who is the real customer: the buyer, the sponsor or the people who use the result?', whyItMatters: 'Procurement signs, a sponsor judges and users decide whether it worked. Each needs something different.' },
    { question: 'Where does the client\'s own process make work wait?', whyItMatters: 'Improving only your side may leave the total time from request to use almost unchanged.' },
    { question: 'Is this client ready to decide, test and accept work often?', whyItMatters: 'An unready client turns short cycles into a pile of finished work that nobody has reviewed.' },
    { question: 'Which services do we offer repeatedly, and which are truly special?', whyItMatters: 'Treating everything as special makes each estimate a guess and each start slow.' },
    { question: 'Where does our work pass to or from another vendor?', whyItMatters: 'Gaps between vendors are often owned by nobody, and the client blames all of them.' },
  ],
  options: [
    {
      name: 'Streams per client',
      description: 'Each large client has its own value stream map, from a request inside the client to an accepted result.',
      pros: ['Reveals the client-side waits that generic process maps hide.', 'Gives the account lead facts for the steering meeting.'],
      cons: ['Takes effort from client staff who may see it as your job.', 'Lessons from one client do not transfer automatically.'],
      bestWhen: 'A few large accounts provide most of the work.',
    },
    {
      name: 'Streams per service line',
      description: 'The firm maps each standard service, such as application support or cloud migration, across all its clients.',
      pros: ['Improvements reach many clients at once.', 'Supports a clear catalogue with known steps and effort.'],
      cons: ['Hides differences that matter to an individual client.', 'Can favour the firm\'s convenience over the client\'s result.'],
      bestWhen: 'Many smaller clients buy similar services.',
    },
    {
      name: 'Client journey from first contact to renewal',
      description: 'The map covers the relationship: sales, contract, start, delivery, review and renewal.',
      pros: ['Exposes promises lost between sales and delivery.', 'Shows how the first weeks shape the whole engagement.'],
      cons: ['Too broad to improve daily delivery flow by itself.', 'Needs sales and finance to take part fully.'],
      bestWhen: 'Contracts are won but start badly, or clients leave without clear reasons.',
    },
  ],
  recommendedDefault: {
    choice: 'Map one stream per major client, together with that client, and keep a short service catalogue for work that repeats across accounts.',
    why: 'The longest waits usually cross the boundary between the two companies, so only a joint map can show them. The catalogue keeps that learning from staying inside one account.',
    changeIf: [
      'Most clients are small and buy similar services: begin with streams per service line.',
      'New engagements regularly start late: map the journey from signature to first accepted result first.',
      'The client refuses to take part: map your side, mark the waits at the boundary and bring the evidence to the next review.',
    ],
  },
  steps: [
    { title: 'Agree the start and end points', detail: 'With the client, choose the event that begins the clock, such as an approved request, and the one that stops it, such as use by a real user.' },
    { title: 'Walk through recent work', detail: 'Follow three to five real items. For each step note who did it, active time and waiting time.' },
    { title: 'Check client readiness', detail: 'Go through the eight areas on the Client readiness page of this tab with the client. Agree actions for weak areas.' },
    { title: 'Choose one wait to remove', detail: 'Pick the largest wait that both companies can influence, and test one change for a month.' },
    { title: 'Describe the repeatable services', detail: 'For each service, state the result, what is included, what the client must provide, how it is charged and typical limits.' },
    { title: 'Review with sales', detail: 'Check new proposals against the catalogue and record every exception with a reason.' },
  ],
  inputs: [
    'Recent work items with their dates and handovers',
    'Contract boundaries and responsibilities of other vendors',
    'Contacts for each step on the client side',
    'Past proposals, to find services that repeat',
  ],
  outputs: [
    'Joint value stream map with active and waiting time',
    'Client readiness assessment with agreed actions',
    'Service catalogue that sales and delivery both use',
    'One improvement experiment under way in each mapped account',
  ],
  owner: {
    accountable: 'Account lead',
    supportedBy: ['Client sponsor', 'Delivery lead', 'Pod members', 'Service line owner'],
    note: 'The account lead is accountable for each client map. A service line owner keeps the catalogue current across accounts.',
  },
  templateIds: ['client-readiness-assessment', 'value-stream-map'],
  example: {
    illustrative: true,
    title: 'Following one change for a hotel client',
    context: 'A hotel group says that its service partner is slow. The partner\'s team finishes most changes within a week, so both sides feel unfairly judged.',
    body: [
      'They follow one booking rule change together. The partner estimated, built and tested it in six days, but the change took 44 working days from request to use.',
      'The two longest waits are for a client decision on scope and for client acceptance testing. Neither appears in the partner\'s own reports.',
      'The client names a deputy who can decide within limits, and testers join the team every Thursday. Both companies review the next five changes before going further.',
    ],
    valueStream: {
      title: 'One booking rule change, from request to use',
      description: 'Six steps with active and waiting time. Waiting for scope approval by the client and for client acceptance testing accounts for most of the elapsed time.',
      unit: 'working days',
      steps: [
        { name: 'Describe the request', owner: 'Client', wait: 0, active: 1 },
        { name: 'Estimate the work', owner: 'Service partner', wait: 3, active: 1 },
        { name: 'Approve the scope', owner: 'Client', wait: 12, active: 1 },
        { name: 'Build and test', owner: 'Service partner', wait: 2, active: 5 },
        { name: 'Acceptance testing', owner: 'Client', wait: 14, active: 2 },
        { name: 'Release', owner: 'Both', wait: 2, active: 1 },
      ],
    },
  },
  antiPatterns: [
    { name: 'The map stops at the contract boundary', signal: 'The process diagram begins with "requirements received" and ends with "delivered to client".', response: 'Extend it in both directions, to where the need arose and where someone used the result.' },
    { name: 'Everything is bespoke', signal: 'The third cloud migration this year is estimated from an empty sheet.', response: 'Turn the common steps into a catalogue entry and estimate only what differs.' },
    { name: 'Readiness discovered too late', signal: 'In week six the team learns that nobody at the client may approve a change.', response: 'Make readiness part of the proposal stage, with named people for each client duty.' },
    { name: 'Using the map to win an argument', signal: 'The vendor presents a chart that shows only the client\'s delays.', response: 'Draw it together, include your own waits and begin by fixing one of them.' },
  ],
  measures: [
    { name: 'Request to use', definition: 'Elapsed time from an agreed client request to use by the people it was meant for.', readingIt: 'Look at the spread as well as the middle. A few very slow items may shape the client\'s opinion.' },
    { name: 'Waiting share by company', definition: 'How the waiting time in the stream divides between client, firm and other vendors.', readingIt: 'Use it to choose the next joint improvement. It should never be used to assign blame.' },
    { name: 'Catalogue fit', definition: 'Proposals that use a catalogue service with few or no exceptions.', readingIt: 'Many exceptions may mean that the catalogue is out of date or that sales is reaching beyond it.' },
  ],
  sourceIds: [],
} satisfies ComponentContent
