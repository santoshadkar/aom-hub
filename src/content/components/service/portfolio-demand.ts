import type { ComponentContent } from '@/schema'

export default {
  componentId: 'portfolio-demand',
  orgId: 'service',
  execSummary: [
    'A service firm has two queues: deals it might win and work its clients have already asked for. Problems start when sales commits capacity that delivery has already promised.',
    'We recommend one capacity view for both queues, a joint check before each bid, and a limit on how many new engagements may start at once.',
    'Inside an account, let the client rank requests by the cost of waiting, within the capacity it has bought.',
  ],
  purpose:
    'Match what the firm sells with what its pods can deliver, help each client to choose the most valuable work first, and avoid starting more engagements than leaders can support.',
  designQuestions: [
    { question: 'Who may commit a pod to a start date?', whyItMatters: 'If sales can do so alone, delivery will discover its plan from the signed contract.' },
    { question: 'Which work should we decline, even when we have free people?', whyItMatters: 'A poor match fills the bench this month and blocks a better client next month.' },
    { question: 'How many engagements can begin in the same month?', whyItMatters: 'Starts need senior attention. Too many at once lower the quality of all of them.' },
    { question: 'How does a client with several departments agree on one order of work?', whyItMatters: 'If the client cannot decide, the pod will be asked to judge between its paying customers.' },
    { question: 'How do we compare an urgent small client with a patient large one?', whyItMatters: 'Without a stated rule, volume of complaints decides, and quiet clients drift away.' },
  ],
  options: [
    {
      name: 'Accept and staff',
      description: 'Sales wins the work, and resource managers then find people for it.',
      pros: ['Supports quick growth when skills are plentiful.', 'Leaves sales free to move quickly.'],
      cons: ['Pods are broken up to fill new contracts.', 'Existing clients pay for the disruption.'],
      bestWhen: 'The firm is young and most of its people are still free.',
    },
    {
      name: 'Joint pipeline and capacity board',
      description: 'Sales and delivery review likely deals and pod availability together each week, and limit the number of starts.',
      pros: ['Promises rest on real availability.', 'Hiring needs become visible earlier.'],
      cons: ['Sales may see it as a brake on winning deals.', 'Needs honest estimates of how likely each deal is.'],
      bestWhen: 'The firm runs several pods and wants to keep them stable.',
    },
    {
      name: 'Demand managed inside each account',
      description: 'Every large client has a reserved capacity and its own intake. The client ranks requests for its pods.',
      pros: ['The client controls its own priorities.', 'Reduces competition between clients for the same people.'],
      cons: ['Spare capacity in one account cannot easily help another.', 'Works only where contracts provide steady capacity.'],
      bestWhen: 'A few strategic clients account for most of the work.',
    },
  ],
  recommendedDefault: {
    choice: 'A joint pipeline and capacity board for new work, combined with client-ranked demand inside each account that has its own pods.',
    why: 'The two levels answer different questions. The board decides which engagements the firm should start. The client decides what its pods do next. Mixing them creates most of the conflict between sales and delivery.',
    changeIf: [
      'Most work comes from one client: use its intake alone and review new deals case by case.',
      'Requests are small and frequent, as in support work: use a flow system with service classes in place of a ranked list.',
      'The bench is large: relax the limit on starts for a short time, but keep the check on how well each deal fits.',
    ],
  },
  steps: [
    { title: 'Put both queues on one page', detail: 'Show likely deals with their needs and dates beside each pod\'s availability for the next two quarters.' },
    { title: 'Agree the fit criteria', detail: 'Define a good deal: suitable skills, client readiness, fair terms and room for follow-on work. Use it at every bid review.' },
    { title: 'Limit the starts', detail: 'Decide how many engagements may be in their first month at once, based on the senior people who can support them.' },
    { title: 'Set up intake for each account', detail: 'Give the client one place for requests and a short format: need, users affected and the effect of waiting.' },
    { title: 'Rank by cost of delay', detail: 'Help the client to compare what is lost by waiting with the size of the work. Weighted Shortest Job First is one way to do this.' },
    { title: 'Forecast from history', detail: 'Use each pod\'s past delivery to give ranges for dates, and share them with sales before the next promise.' },
  ],
  inputs: [
    'Sales pipeline with a realistic likelihood for each deal',
    'Pod availability, contract end dates and notice periods',
    'Client requests with the effect of waiting',
    'Delivery history for each pod',
  ],
  outputs: [
    'Weekly joint view of pipeline and capacity',
    'Fit criteria used to accept, shape or decline a deal',
    'Ranked intake for each account, visible to the client',
    'Limit on simultaneous starts, with an owner for exceptions',
  ],
  owner: {
    accountable: 'Chief Operating Officer or business unit head',
    supportedBy: ['Head of Sales', 'Head of Delivery', 'Resource management', 'Account leads'],
    note: 'This role must be able to say no to sales and to delivery alike. Inside an account, the client owner ranks the work.',
  },
  templateIds: ['demand-intake'],
  example: {
    illustrative: true,
    title: 'Three starts in one month',
    context: 'A firm with nine pods has won three deals that all begin in March. In the past, it would have taken people from running accounts.',
    body: [
      'The board shows that one pod becomes free in March and another in April. The firm has agreed that at most two engagements may be in their first month together.',
      'Sales offers the third client an April start with a short readiness phase in March. The client accepts, because it still has to arrange access.',
      'In a running account, the client compares four requests. A small change that stops wrong deliveries costs most to delay, so it goes before a larger new report.',
    ],
  },
  antiPatterns: [
    { name: 'Sold on Friday, starts on Monday', signal: 'Delivery learns the scope and the names of the team after signature.', response: 'Require a delivery lead at the bid review, and give that person the right to stop a start date.' },
    { name: 'Bench-driven bidding', signal: 'The firm chases weak deals because eight people have no work this month.', response: 'Use free time for learning or internal improvement, and keep the fit criteria.' },
    { name: 'The loudest client', signal: 'One client calls an executive, and a pod from another account is moved overnight.', response: 'Route such requests to the board, where the effect on the other client is visible.' },
    { name: 'Ranking by department', signal: 'Each department at the client gets one item in turn, whatever its value.', response: 'Offer to lead a session in which the departments compare the cost of waiting together.' },
  ],
  measures: [
    { name: 'Starts with a stable pod', definition: 'New engagements that began on the planned date with an existing pod.', readingIt: 'A fall suggests that sales commitments run ahead of capacity.' },
    { name: 'Forecast range met', definition: 'How often work finished within the date range given to the client.', readingIt: 'Ranges that are always met may be too wide. Aim for useful, not perfect.' },
    { name: 'Deals declined or reshaped', definition: 'Bids that changed or stopped because of the fit criteria.', readingIt: 'None at all means that the criteria are not being used. Follow up on how the reshaped deals performed.' },
  ],
  sourceIds: ['safe-wsjf', 'kanban-guide-2025'],
} satisfies ComponentContent
