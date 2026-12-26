import type { ComponentContent } from '@/schema'

export default {
  componentId: 'roles-decision-rights',
  orgId: 'service',
  execSummary: [
    'In client work, the person who sets priorities usually has a different employer from the people who do the work. Unclear decision rights therefore become commercial disputes.',
    'We recommend a named Product Owner on the client side, supported by a proxy from your firm whose limits are written down.',
    'Agree who decides on scope, staffing and release before the work begins, and attach it to the statement of work.',
  ],
  purpose:
    'Make clear, across two companies, who decides what to build, who decides how, who may change the commercial agreement, and what happens when the right person is not available.',
  designQuestions: [
    { question: 'Does the client have someone with the time and authority to act as Product Owner?', whyItMatters: 'A busy sponsor with authority but no time will hold up the team as surely as a contact with time but no authority.' },
    { question: 'What may a proxy Product Owner decide without asking the client?', whyItMatters: 'Without written limits, the proxy either refers everything back or takes risks that the client never accepted.' },
    { question: 'Who can agree a change that affects price or date?', whyItMatters: 'Friendly agreements inside the team can commit the firm to work that nobody will pay for.' },
    { question: 'What happens to project managers when teams manage their own work?', whyItMatters: 'If this stays unanswered, experienced people will protect the old way of working.' },
    { question: 'Who represents the firm when the client and the team disagree?', whyItMatters: 'The team should not have to risk the relationship in order to give an honest answer.' },
  ],
  options: [
    {
      name: 'Client Product Owner',
      description: 'A client employee owns priorities and accepts work. Your firm supplies the rest of the team.',
      pros: ['Decisions come directly from the business that will use the result.', 'Acceptance disputes become rare, because the owner sees work often.'],
      cons: ['Depends on one person who may have another full-time job.', 'New client owners often need coaching in the role.'],
      bestWhen: 'The client can release someone with real authority for a fixed part of each week.',
    },
    {
      name: 'Proxy Product Owner from the firm',
      description: 'Your business analyst or product specialist manages the backlog daily, under limits set by a client decision maker.',
      pros: ['The team gets answers the same day.', 'Keeps the client\'s effort modest and predictable.'],
      cons: ['Can drift away from what the business wants.', 'The firm may appear to be directing its own spending.'],
      bestWhen: 'The client decision maker is available weekly but not daily.',
    },
    {
      name: 'Traditional project manager interface',
      description: 'A project manager on each side agrees scope and progress, and passes direction to the team.',
      pros: ['Familiar to procurement and to many client organisations.', 'Gives a single contact for contract matters.'],
      cons: ['Adds two relays between users and builders.', 'Encourages both sides to defend the plan, not improve the result.'],
      bestWhen: 'The scope is fixed and well understood, or the contract demands it.',
    },
  ],
  recommendedDefault: {
    choice: 'A client Product Owner with authority, paired with a proxy from the firm for daily questions, and a delivery lead who alone handles commercial changes.',
    why: 'The pairing keeps authority with the client and availability with the team. Keeping commercial talks away from the backlog lets the team discuss options freely without making promises about money.',
    changeIf: [
      'The client can commit a skilled owner for most of the week: drop the proxy and keep one voice.',
      'The work is a managed service with agreed outcomes: your firm can own the backlog, and the client sets goals and limits.',
      'The client insists on project managers on both sides: accept the interface, but agree direct contact between users and the team.',
    ],
  },
  steps: [
    { title: 'List recent disagreements', detail: 'Collect real cases about scope, acceptance, staffing or release. They show which decisions need clear owners.' },
    { title: 'Name the client decision maker', detail: 'Agree the person, the weekly time, the deputy and the response time. Record it in the statement of work.' },
    { title: 'Set the proxy\'s limits', detail: 'Give examples of what the proxy may decide, what needs confirmation and what must always go to the client.' },
    { title: 'Separate backlog and commercial decisions', detail: 'State that reordering work of similar size is a backlog decision, and that a change to price, date or outcome goes to the delivery lead.' },
    { title: 'Map the present roles', detail: 'For each project manager, analyst and technical lead, describe the new contribution and the support offered. Speak to them before publishing it.' },
    { title: 'Rehearse with scenarios', detail: 'Walk both companies through three situations, including an urgent request while the client owner is on holiday.' },
  ],
  inputs: [
    'Statement of work with its acceptance and change clauses',
    'Names and availability of client decision makers',
    'Current job roles and career grades in the firm',
    'Examples of delayed or disputed decisions',
  ],
  outputs: [
    'RACI covering both companies, attached to the statement of work',
    'Written limits for the proxy Product Owner',
    'Decision matrix that separates backlog and commercial decisions',
    'Transition plan for people whose role changes',
  ],
  owner: {
    accountable: 'Delivery lead for the account',
    supportedBy: ['Client sponsor', 'Account lead', 'Legal and commercial', 'HR partner'],
    note: 'The delivery lead owns the agreement on your side. The client sponsor must confirm it, since half of the roles belong to the client.',
  },
  templateIds: ['raci', 'decision-rights-matrix'],
  example: {
    illustrative: true,
    title: 'A proxy with clear limits at a utility client',
    context: 'A utility company appoints its head of customer service as Product Owner. This person can give the partner\'s team two hours a week.',
    body: [
      'The partner provides a proxy. The agreement says that the proxy may reorder items, clarify rules and accept small fixes. New customer messages and anything that affects bills need the owner\'s approval.',
      'The former project manager becomes delivery lead, with charge of risks, staffing and commercial talks, and no longer assigns tasks.',
      'After six weeks they review 20 decisions. Three should have gone to the client sooner, so they add those types to the list.',
    ],
  },
  antiPatterns: [
    { name: 'Owner on paper', signal: 'The client Product Owner has not attended a review for a month.', response: 'Show the sponsor what the absence delays, and ask for a deputy with real authority.' },
    { name: 'The proxy who guesses', signal: 'The proxy says "I think they want this", and the work is rejected later.', response: 'Give the proxy direct contact with users, and log assumptions for a weekly check with the client.' },
    { name: 'Scrum Master as project manager', signal: 'The title changed, but the same person still assigns tasks and chases status.', response: 'Clarify the role with that person, provide coaching and move the commercial duties elsewhere.' },
    { name: 'Generosity without a record', signal: 'The team keeps agreeing to small extras to please the client.', response: 'Let the team swap items of similar size freely, and log anything additional for the delivery lead.' },
  ],
  measures: [
    { name: 'Client decision time', definition: 'Time from raising a question to receiving a decision from the client owner or the deputy.', readingIt: 'Compare it with the agreed response time, and discuss patterns with the sponsor each month.' },
    { name: 'Proxy decisions reversed', definition: 'Decisions by the proxy that the client later changed.', readingIt: 'A few are healthy. A rising number calls for clearer limits or more contact with users.' },
    { name: 'Unrecorded extras', definition: 'Work completed outside the agreement that was found later in reviews of time or scope.', readingIt: 'It points to pressure on the team or to unclear commercial limits. Look for the cause, not a culprit.' },
  ],
  regulatedNote:
    'Some clients must keep certain approvals with their own named staff. Ask the client\'s compliance team which decisions a supplier may never make.',
  sourceIds: ['scrum-guide-2020'],
} satisfies ComponentContent
