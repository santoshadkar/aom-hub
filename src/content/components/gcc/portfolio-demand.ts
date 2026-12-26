import type { ComponentContent } from '@/schema'

export default {
  componentId: 'portfolio-demand',
  orgId: 'gcc',
  execSummary: [
    'Requests reach a centre through friendly emails, functional heads and formal plans, all at once. Local leaders accept nearly all of them, because refusing headquarters feels risky.',
    'We recommend one visible intake shared by both sites, ranking by the cost of delay to the group, and a firm limit on work in progress.',
    'The limit gives the centre a neutral reason to say "not yet", without questioning anyone\'s importance.',
  ],
  purpose:
    'Bring requests from every business unit into one open queue, compare them by their value to the parent company, and protect squads from being asked to do everything at the same time.',
  designQuestions: [
    { question: 'Through how many routes does work reach the centre today?', whyItMatters: 'Hidden routes make every plan wrong and favour people with good contacts.' },
    { question: 'Who can compare the needs of two business units fairly?', whyItMatters: 'The centre should not have to judge between two of its own sponsors.' },
    { question: 'What happens when someone at the centre says no?', whyItMatters: 'If a refusal is overturned by a phone call, people will stop refusing and start missing dates.' },
    { question: 'How much capacity should be kept for operations and incidents?', whyItMatters: 'Centres often run live services, and a plan that ignores this will fail in the first busy week.' },
    { question: 'Can the centre propose work, or only receive it?', whyItMatters: 'A route for local ideas is an early sign of the move from supplier to partner.' },
  ],
  options: [
    {
      name: 'Quota for each business unit',
      description: 'Every business unit receives a fixed share of capacity and decides how to use it.',
      pros: ['Seen as fair, and requires little debate.', 'Gives each unit a dependable amount of help.'],
      cons: ['Low-value work in one unit goes ahead of urgent work in another.', 'Shares are hard to change once they are given.'],
      bestWhen: 'Units are independent and would not accept a common ranking.',
    },
    {
      name: 'Joint portfolio with one ranking',
      description: 'A small group from both sites ranks significant requests for all units together, using the same criteria.',
      pros: ['Capacity goes to what matters most for the group.', 'Conflicts are settled before they reach the squads.'],
      cons: ['Units have to explain their value in comparable terms.', 'Needs a respected chair with authority over the units.'],
      bestWhen: 'Business units share a leader or a common strategy.',
    },
    {
      name: 'Flow-based intake for each service',
      description: 'Each service at the centre has its own queue with limits and expected response times.',
      pros: ['Fast and predictable for frequent small requests.', 'Keeps routine matters away from senior forums.'],
      cons: ['Large initiatives across services still need coordination.', 'Queues can fill with minor items if nobody reviews them.'],
      bestWhen: 'Much of the demand is operational or repeats often.',
    },
  ],
  recommendedDefault: {
    choice: 'A joint portfolio with one ranking for significant work, and flow-based intake for routine requests, both visible at headquarters and at the centre.',
    why: 'Large requests need a judgement about the whole group, and small ones need speed. Separating them keeps senior time for real choices, while open queues end the private routes.',
    changeIf: [
      'Business units refuse a common ranking: begin with quotas, and keep a portion for work that serves several units.',
      'The centre owns whole slices with value stream funding: let each stream owner rank the work, and use the joint group only for conflicts.',
      'Nearly all demand is support work: concentrate on flow-based intake and response times.',
    ],
  },
  steps: [
    { title: 'Find all the routes', detail: 'For two weeks, squads note where each request came from. Share the result without names.' },
    { title: 'Open one front door', detail: 'Create a single intake with a short form. Ask leaders at headquarters to send people there politely when they use an old route.' },
    { title: 'Separate the sizes', detail: 'Define which requests go straight to a service queue and which need the joint portfolio group.' },
    { title: 'Choose the ranking method', detail: 'Compare what the group loses by waiting with how long the work takes. Weighted Shortest Job First follows this idea.' },
    { title: 'Set limits on work in progress', detail: 'Agree how many significant items each tribe may have open. Begin with the present number, then lower it.' },
    { title: 'Meet at a fair hour', detail: 'Hold a short ranking session every two weeks at a time that rotates, with written input beforehand.' },
    { title: 'Reserve room for local ideas', detail: 'Keep a small, agreed amount of capacity for improvements that the centre proposes, and report what came of them.' },
  ],
  inputs: [
    'Record of requests by route and by business unit',
    'Goals and deadlines of each business unit',
    'Capacity used by operations, incidents and planned work',
    'Known legal or audit dates that cannot be moved',
  ],
  outputs: [
    'Single intake that both sites can see',
    'Ranked portfolio with the reason for each position',
    'Agreed limits on work in progress for each tribe',
    'Route and capacity for ideas from the centre',
  ],
  owner: {
    accountable: 'Portfolio lead reporting to the sponsoring executive',
    supportedBy: ['Business unit representatives', 'Tribe leads at both sites', 'Head of the GCC', 'Finance partner'],
    note: 'The portfolio lead can be based at the centre, but must have the sponsor\'s visible support when two business units disagree.',
  },
  templateIds: ['demand-intake'],
  example: {
    illustrative: true,
    title: 'Closing the side doors',
    context: 'Tribe leads at a pharmaceutical supplier\'s centre believe that they have 30 open items. A two-week count finds 74, from 11 different routes.',
    body: [
      'The sponsor asks everyone to use one intake. A joint group ranks the 26 significant items and sends the small ones to service queues.',
      'Each tribe may have five significant items open. One unit\'s dashboard moves to position nine, because a delay costs little, and its leader can see why.',
      'One idea from the centre, fewer manual label checks, uses the reserved capacity. The plants adopt it, and the next idea gets a hearing more easily.',
    ],
  },
  antiPatterns: [
    { name: 'Yes to headquarters', signal: 'Every request is accepted, and dates are missed quietly a few weeks later.', response: 'Agree the limit with the sponsor, and let the queue give the answer in place of a person.' },
    { name: 'The favour economy', signal: 'Work gets done because someone knows someone from an earlier project.', response: 'Thank them for the contact, enter the request in the intake and show its position.' },
    { name: 'Everything is priority one', signal: 'The tool has five priority levels, and all items are at the highest.', response: 'Replace levels with a single ordered list. Two items cannot share the first place.' },
    { name: 'Forgotten operations', signal: 'Quarterly plans fill all capacity, and each incident then delays a promised item.', response: 'Reserve capacity based on what operations used in recent quarters, and review it regularly.' },
  ],
  measures: [
    { name: 'Requests outside the intake', definition: 'Work found in squads that did not come through the agreed front door.', readingIt: 'Expect some at first. Look at which route remains, and ask the sponsor for help with it.' },
    { name: 'Work in progress against the limit', definition: 'Number of significant items open in each tribe compared with its agreed limit.', readingIt: 'If the limit is often broken, find out who allowed the exception and what it delayed.' },
    { name: 'Age of open items', definition: 'Time since work started on each item that is not yet finished.', readingIt: 'Old items often wait for a decision at the other site. Discuss the oldest first.' },
  ],
  sourceIds: ['safe-wsjf', 'kanban-guide-2025'],
} satisfies ComponentContent
