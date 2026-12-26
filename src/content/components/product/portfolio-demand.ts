import type { ComponentContent } from '@/schema'

export default {
  componentId: 'portfolio-demand',
  orgId: 'product',
  execSummary: [
    'Ideas for a product come from everywhere and never stop. The task of a portfolio is not to schedule them all but to keep attention on a few that matter.',
    'We recommend managing a small number of product bets at company level, leaving daily priorities to the teams, and saying no in public with reasons.',
    'Fewer things in progress is usually the quickest way to finish more of them.',
  ],
  purpose:
    'Turn an endless stream of ideas into a small number of active bets, keep room to learn before committing, and give everyone who made a request an honest answer.',
  designQuestions: [
    { question: 'Which ideas need a company decision, and which can a team settle alone?', whyItMatters: 'Sending small ideas to senior reviews slows teams and wastes the attention of leaders.' },
    { question: 'What are we certain about, and what are we only hoping?', whyItMatters: 'A priority score built on guesses looks exact but still needs testing.' },
    { question: 'How many bets can the company truly follow at once?', whyItMatters: 'Each active bet needs design, data, marketing and leadership, not only engineers.' },
    { question: 'How do we treat a request from a customer who threatens to leave?', whyItMatters: 'If every threat wins, a few large customers will design the product for everyone.' },
    { question: 'What do we owe people whose ideas we decline?', whyItMatters: 'Silence makes them ask again through another person. A clear reason usually ends it well.' },
  ],
  options: [
    {
      name: 'Shared scoring list',
      description: 'All ideas enter one list and receive a score for value, effort and confidence.',
      pros: ['Makes comparison open and structured.', 'Helps new product managers to ask useful questions.'],
      cons: ['Scores can be adjusted to support a favourite.', 'The list grows until nobody reads it.'],
      bestWhen: 'The company needs a common language for discussing priorities.',
    },
    {
      name: 'Bets at the top, team choice below',
      description: 'Leaders maintain a short board of active bets. Teams choose the work within their outcomes.',
      pros: ['Leaders concentrate on direction, and teams on solutions.', 'Limits the number of large efforts by design.'],
      cons: ['Ideas that cross several teams need a clear sponsor.', 'Depends on teams having real outcome goals.'],
      bestWhen: 'Lasting teams exist and the strategy is clear.',
    },
    {
      name: 'Now, next, later roadmap',
      description: 'Work is grouped by certainty and time horizon, without dates for distant items.',
      pros: ['Shows direction without false precision.', 'Easy to share with customers and sales.'],
      cons: ['Does not say why one item is ahead of another.', '"Later" can become a polite word for never.'],
      bestWhen: 'You need to explain plans outside the product group.',
    },
  ],
  recommendedDefault: {
    choice: 'A visible board of no more than five active bets for the company, team-level choice for everything else, and a now, next, later view for communication.',
    why: 'It puts a limit where overload begins, at the level of large efforts. Teams keep their freedom, and the rest of the company receives a simple picture that does not promise dates too early.',
    changeIf: [
      'There are only one or two teams: a single ordered list is enough.',
      'Contracts with large customers include dated promises: show them separately, and count them against the limit.',
      'Teams still depend heavily on each other: limit the bets even further until the boundaries improve.',
    ],
  },
  steps: [
    { title: 'Count what is in progress', detail: 'List every significant effort that has begun and is not in the hands of customers. The total is often a surprise.' },
    { title: 'Finish, pause or stop', detail: 'Reduce the list to the agreed limit. Tell the people involved what was learned and what happens to the work.' },
    { title: 'Define the path of an idea', detail: 'Use a few clear states such as raised, exploring, active, measuring and closed. Limit both exploring and active.' },
    { title: 'Judge by delay and by doubt', detail: 'Ask what waiting would cost and how sure you are. Weighted Shortest Job First compares delay with job length but has no separate score for doubt, so test doubtful ideas first.' },
    { title: 'Answer every request', detail: 'Give a yes, a no or a "not now" with one sentence of reasoning. Keep the answers where others can read them.' },
    { title: 'Clear the list twice a year', detail: 'Close ideas that nobody has touched for six months. Good ones come back with better evidence.' },
  ],
  inputs: [
    'Product strategy and current bets',
    'Customer requests, grouped by the problem behind them',
    'Evidence from discovery and from earlier releases',
    'Capacity of teams and of shared specialists',
  ],
  outputs: [
    'Board of active bets with a clear limit',
    'States and entry conditions for ideas',
    'Now, next, later roadmap for the wider company',
    'Public answers to declined or postponed requests',
  ],
  owner: {
    accountable: 'Chief Product Officer',
    supportedBy: ['Product directors', 'Chief Technology Officer', 'Head of Sales', 'Customer support lead'],
    note: 'Sales and support bring evidence and must be heard. The order of the bets remains a product decision.',
  },
  templateIds: ['demand-intake'],
  example: {
    illustrative: true,
    title: 'Seventeen efforts become four',
    context: 'A company that makes software for garden centres finds 17 large efforts in progress across six teams. Only two have reached customers this quarter.',
    body: [
      'Leaders set a limit of four bets. Five efforts are close to finished and are released first. The others are paused or stopped, with a note on what was learned.',
      'A large customer asks for a special stock report. Looking at the problem behind it, a team finds that 20 customers struggle with seasonal ordering, and this becomes a bet.',
      'Requests now receive an answer within a week. Sales staff begin to bring customer problems in place of feature lists, because those get a better hearing.',
    ],
  },
  antiPatterns: [
    { name: 'The idea graveyard', signal: 'The backlog holds hundreds of items, some written by people who left years ago.', response: 'Close old items with a friendly message, and keep only what is being explored or built.' },
    { name: 'Scores that always agree', signal: 'The favourite project of a senior person always ends up with the highest score.', response: 'Discuss the evidence for each value before the total, and record who gave it.' },
    { name: 'A roadmap full of promises', signal: 'Exact dates appear for items that nobody has studied yet.', response: 'Give dates only for work in progress, and use "next" and "later" for the rest.' },
    { name: 'One big customer steers', signal: 'Half of the team is busy with features used by a single account.', response: 'Look for the general problem behind the request. If there is none, price it as special work or decline.' },
  ],
  measures: [
    { name: 'Active bets', definition: 'Number of company-level bets in progress compared with the agreed limit.', readingIt: 'If it is always above the limit, leaders are adding without removing.' },
    { name: 'Idea to decision', definition: 'Time from receiving a request to giving its sender a clear answer.', readingIt: 'A quick no is worth more than a slow maybe. Watch the oldest open requests.' },
    { name: 'Finished and measured', definition: 'Bets that reached customers and had their effect reviewed.', readingIt: 'If many are released and few are reviewed, the company is not yet learning from its portfolio.' },
  ],
  sourceIds: ['safe-wsjf', 'kanban-guide-2025'],
} satisfies ComponentContent
