import type { ComponentContent } from '@/schema'

export default {
  componentId: 'vision-strategy-outcomes',
  orgId: 'product',
  execSummary: [
    'Product companies seldom lack ideas. They lack a strategy sharp enough to say which good ideas will not be built.',
    'We recommend a stable product vision, a strategy with a few named bets, and quarterly OKRs that teams write in response to it.',
    'The change is felt when leaders stop approving features and start asking what was learned about each bet.',
  ],
  purpose:
    'Give product teams enough direction to make their own choices: which customers matter most, which bets the company is making, and how everyone will know whether a bet is paying off.',
  designQuestions: [
    { question: 'Which customers are we choosing not to serve for now?', whyItMatters: 'A strategy that includes everybody gives teams no help when two requests conflict.' },
    { question: 'What must be true for each bet to succeed?', whyItMatters: 'Stated beliefs can be tested early. Hidden ones are discovered after the launch.' },
    { question: 'Which single measure best shows that customers receive value?', whyItMatters: 'Revenue arrives late. Teams need an earlier signal that they can affect.' },
    { question: 'How much of the objective comes from the team and how much from above?', whyItMatters: 'Objectives handed down in full detail are only a feature list with new wording.' },
    { question: 'When would we stop a bet that has strong internal supporters?', whyItMatters: 'Agreeing the conditions beforehand is far easier than arguing when careers are attached.' },
    { question: 'Which principles help a team to choose when the strategy gives no answer?', whyItMatters: 'Teams meet many small choices that no strategy covers. Clear guiding principles keep these choices in line.' },
  ],
  options: [
    {
      name: 'Founder or executive roadmap',
      description: 'Senior leaders choose the main features and dates, and teams plan how to build them.',
      pros: ['Decisions are quick while a few people hold all the knowledge.', 'Works well when the vision is strong and the product is young.'],
      cons: ['Teams stop questioning ideas that customers may not want.', 'Leaders turn into a queue as the product grows.'],
      bestWhen: 'The company is very small and its founders speak to customers every day.',
    },
    {
      name: 'Strategy with product bets and team OKRs',
      description: 'Leaders set the vision, the strategy and a few bets. Teams propose objectives and choose the solutions.',
      pros: ['Combines clear direction with freedom to find the best answer.', 'Lets weak ideas be dropped without the plan appearing to fail.'],
      cons: ['Needs product leaders who can explain strategy in plain words.', 'Teams without good data may set goals that are easy to reach.'],
      bestWhen: 'Several product teams exist and leaders can no longer follow every decision.',
    },
    {
      name: 'One company-wide measure',
      description: 'All teams work towards one shared measure of customer value, with supporting measures below it.',
      pros: ['Very easy to remember and to repeat.', 'Encourages teams to help each other across boundaries.'],
      cons: ['Teams far from the measure struggle to see their part.', 'A single number can be raised in ways that harm customers.'],
      bestWhen: 'There is one main product with one dominant way of delivering value.',
    },
  ],
  recommendedDefault: {
    choice: 'A strategy with three to five product bets, each with stated beliefs and a review date, and quarterly OKRs proposed by the teams.',
    why: 'It leaves the hard choices about direction with leaders and the choice of solution with the people closest to users. It also makes stopping a normal event, which releases money and attention for better ideas.',
    changeIf: [
      'You have not yet found customers who clearly want the product: use one learning goal and skip the formal OKR cycle.',
      'There is one simple product: a company-wide measure with a few supporting measures may be enough.',
      'Most revenue comes from a few large contracts: add an explicit bet for those customers so that it does not hide in every backlog.',
    ],
  },
  steps: [
    { title: 'Restate the product vision', detail: 'Describe how the customer\'s life or work will differ in a few years. Leave out features and technology.' },
    { title: 'Study evidence about customers', detail: 'Combine usage data, interviews, support themes and reasons for leaving. Mark what is known and what is assumed.' },
    { title: 'Make the strategic choices', detail: 'Write down the target customers, the problems to solve first and at least three attractive things you will not do.' },
    { title: 'Write guiding principles as trade-offs', detail: 'State what you prefer over what, for example a simple product over a complete one. Both sides must be attractive, or it guides nobody.' },
    { title: 'Define the bets', detail: 'For each bet, record the belief, the expected change in customer behaviour, the money at stake and the signal that would end it.' },
    { title: 'Invite objectives from teams', detail: 'Share the strategy, let each team draft an objective and key results, then discuss gaps and overlaps in one session.' },
    { title: 'Review the learning', detail: 'Each quarter, ask what the evidence says about the beliefs. Continue, change or stop each bet, and tell everyone why.' },
  ],
  referenceTables: [
    {
      title: 'Guiding principles as trade-offs',
      caption: 'Examples for a product company. Replace them with choices that are true for you',
      columns: ['We prefer', 'Over', 'So a team would'],
      rows: [
        ['A simple product', 'A complete one', 'Leave out an option that only a few customers request'],
        ['Learning early', 'Being right the first time', 'Show a rough version to ten customers'],
        ['Customer trust', 'Quick growth', 'Drop a design that makes leaving difficult'],
        ['Lasting outcomes', 'Launch dates', 'Delay an announcement until the results are known'],
        ['Improving what exists', 'Adding something new', 'Repair the first-use experience before building the next feature'],
      ],
    },
  ],
  inputs: [
    'Product analytics, retention patterns and customer interviews',
    'Market view, including the alternatives that customers use today',
    'Sales and support themes, with the size of each customer group',
    'Technical limits that affect which bets are possible',
  ],
  outputs: [
    'Product vision and a two-page strategy with explicit exclusions',
    'Bet sheet with beliefs, funding, signals and review dates',
    'Team OKRs that refer to a bet or to the health of the product',
    'Published log of bets continued, changed or stopped',
    'Guiding principles written as trade-offs',
  ],
  owner: {
    accountable: 'Chief Product Officer',
    supportedBy: ['Chief Executive', 'Chief Technology Officer', 'Product directors', 'Customer research lead'],
    note: 'In a young company this is often the founder. Name the date or size at which it will pass to a product leader.',
  },
  templateIds: ['aom-canvas', 'okr-sheet'],
  example: {
    illustrative: true,
    title: 'A language learning app picks its bets',
    context: 'A subscription app for language learners has 38 ideas on its roadmap. New users arrive steadily, yet many stop within their first month.',
    body: [
      'Research suggests that learners leave when they cannot fit lessons into their day. Leaders choose busy adult beginners as the target group and postpone the schools market.',
      'They name three bets, one of which is "Five-minute lessons keep beginners active". The belief, the money at stake and the signal that would end it fit on one page.',
      'The lesson team proposes the objective "Beginners build a weekly habit". When the first design shows no change in behaviour, the team tries reminders tied to a commute and keeps the objective.',
    ],
  },
  antiPatterns: [
    { name: 'Strategy as a sorted wish list', signal: 'The strategy document names 30 initiatives, all described as critical.', response: 'Ask which one would be stopped first. Repeat until only the real bets are left.' },
    { name: 'Key results that list features', signal: 'A key result reads "Launch the new dashboard by June".', response: 'Ask what customers will do differently because of the dashboard, and measure that.' },
    { name: 'The immortal bet', signal: 'A project has missed its signals for three quarters and always receives one more.', response: 'Set the stopping condition when you fund it, and let someone outside the team present the evidence.' },
    { name: 'Copying a competitor\'s roadmap', signal: 'Work enters the plan because a rival announced something similar.', response: 'Ask for evidence that your own target customers have the problem before giving it a team.' },
  ],
  measures: [
    { name: 'Bets with a decision', definition: 'Share of active bets that were explicitly continued, changed or stopped at the last review.', readingIt: 'If every bet always continues, the review is a status meeting. Expect some to end.' },
    { name: 'Customer value measure', definition: 'The chosen early signal that users get value, such as completing a key task in their first week.', readingIt: 'Track it by group of new customers, and check it against retention to confirm that it still predicts anything.' },
    { name: 'Strategy recall', definition: 'What people in different teams say when asked for the current bets, without looking them up.', readingIt: 'Varied answers point to unclear communication, not to careless staff.' },
  ],
  sourceIds: ['okr-what-matters'],
} satisfies ComponentContent
