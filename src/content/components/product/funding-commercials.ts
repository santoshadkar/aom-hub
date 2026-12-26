import type { ComponentContent } from '@/schema'

export default {
  componentId: 'funding-commercials',
  orgId: 'product',
  execSummary: [
    'Approving money project by project makes teams defend old promises. Product companies need to fund teams for the long term and ideas for the short term.',
    'We recommend stable funding for product teams, a visible split between growth, core and technical health, and release of money for new bets in stages.',
    'Pricing belongs in this component too, since it decides how customer value turns into revenue.',
  ],
  purpose:
    'Provide steady funding for lasting teams, move money quickly towards the bets that show results, and keep enough aside for the technical health on which all future work depends.',
  designQuestions: [
    { question: 'Are we paying for teams, for projects or for ideas?', whyItMatters: 'Each choice rewards something different: learning over time, meeting a plan or a persuasive proposal.' },
    { question: 'How much capacity goes to growth, to existing customers and to technical health?', whyItMatters: 'If the split is not chosen openly, the loudest request will choose it.' },
    { question: 'What evidence releases the next amount for a new bet?', whyItMatters: 'Small steps limit the loss from a wrong idea and allow more ideas to be tried.' },
    { question: 'How long could we continue if a major bet failed?', whyItMatters: 'The answer decides how bold the company can afford to be, especially before it makes a profit.' },
    { question: 'Does our pricing grow with the value that customers receive?', whyItMatters: 'If it does not, a better product can raise costs without raising income.' },
  ],
  options: [
    {
      name: 'Project budgets',
      description: 'Each initiative presents a business case, receives a budget and ends on a date.',
      pros: ['Gives finance a clear start, end and total.', 'Suits work that really is done once.'],
      cons: ['Teams break up just as they begin to learn.', 'Benefits promised in the case are seldom checked later.'],
      bestWhen: 'The work is a single event, such as moving out of a data centre.',
    },
    {
      name: 'Stable product team funding',
      description: 'Each lasting team has a yearly budget. Leaders adjust the balance between teams a few times a year.',
      pros: ['Team knowledge grows and planning is simple.', 'Costs are predictable, since most of them are salaries.'],
      cons: ['Money can stay in an area after its need has passed.', 'New ideas need another source of funds.'],
      bestWhen: 'The product has customers and needs continuous improvement.',
    },
    {
      name: 'Staged funding for bets',
      description: 'A new idea receives a small amount to test its riskiest belief. Later amounts depend on evidence.',
      pros: ['Limits losses and makes stopping normal.', 'Allows several ideas to be explored at the same time.'],
      cons: ['Demands honest reviews and quick decisions.', 'Too strict for daily improvement of an existing product.'],
      bestWhen: 'The idea is new and the uncertainty is high.',
    },
  ],
  recommendedDefault: {
    choice: 'Stable funding for product teams, plus a separate fund for new bets that is released in stages, with an agreed share of capacity kept for technical health.',
    why: 'Existing products and new ideas have different kinds of risk and need different rules. Keeping technical health as its own line stops it from disappearing under pressure to grow.',
    changeIf: [
      'The company is at an early stage: treat the whole company as one staged bet, and watch how long the cash will last.',
      'One product is being phased out: reduce its team on a published plan and reuse the skills elsewhere.',
      'Investors or a parent company require project reports: translate team funding into that format, and leave the teams undisturbed.',
    ],
  },
  steps: [
    { title: 'See the present split', detail: 'Estimate how last quarter\'s effort was divided between growth, core, technical health and unplanned work.' },
    { title: 'Choose the intended split', detail: 'Agree a target for the next two quarters based on strategy. Publish it so that teams can use it to say no.' },
    { title: 'Fund the teams', detail: 'Give each product team a budget for the year, linked with its customer outcome, without a list of features.' },
    { title: 'Create the bet fund', detail: 'Set its size, who decides, the evidence for each stage and the largest amount for a first test.' },
    { title: 'Rebalance on evidence', detail: 'Each quarter, shift money or people between areas if the evidence supports it. Make one or two moves, not ten.' },
    { title: 'Review pricing with product data', detail: 'Compare how customers use the product with how they pay. Test changes with a small group first.' },
  ],
  inputs: [
    'Product strategy, active bets and team outcomes',
    'Cost of each team, with tools and hosting',
    'Revenue, retention and margin by product or customer group',
    'State of technical health, with known risks',
  ],
  outputs: [
    'Capacity split between growth, core and technical health',
    'Yearly funding for each team, linked with an outcome',
    'Bet fund with stages, limits and decision makers',
    'Pricing hypotheses to test, with an owner',
  ],
  owner: {
    accountable: 'Chief Executive',
    supportedBy: ['Finance lead', 'Chief Product Officer', 'Chief Technology Officer', 'Head of Revenue'],
    note: 'Choices between growth, core and health are company choices. The finance lead runs the process, and product and technology leaders propose the split.',
  },
  templateIds: ['funding-sheet'],
  example: {
    illustrative: true,
    title: 'A fitness app separates its money',
    context: 'A fitness app has five teams and one yearly project list. Reliability work loses every debate, and the app fails on two Sunday evenings.',
    body: [
      'Leaders divide capacity: three teams for core journeys, one for growth and one for technical health, for two quarters.',
      'A separate fund covers new bets. An idea for company memberships receives money for four weeks, to learn whether employers would pay.',
      'Eleven conversations and two signed trials follow, so the second stage is approved. A second idea, printed training plans, stops after its first stage at little cost.',
    ],
  },
  antiPatterns: [
    { name: 'The yearly beauty contest', signal: 'Teams spend two months each autumn on business cases with detailed forecasts for unknown ideas.', response: 'Fund lasting teams by default, and use small stages for what is unknown.' },
    { name: 'Technical debt pays for everything', signal: 'Whenever a date is at risk, the health work is dropped "just this quarter".', response: 'Show the agreed split and the actual split side by side in each quarterly review.' },
    { name: 'All or nothing', signal: 'A new idea receives either a full team for a year or no money at all.', response: 'Offer a small first amount with one question to answer.' },
    { name: 'Discounts as strategy', signal: 'Sales closes each quarter with special prices that nobody records as a product decision.', response: 'Review discounts with product leaders each month, and look for the missing value behind them.' },
  ],
  measures: [
    { name: 'Actual against intended split', definition: 'How closely real effort followed the agreed split between growth, core and technical health.', readingIt: 'A gap in one quarter is normal. The same gap for three quarters means that the strategy differs from the slide.' },
    { name: 'Cost of a stopped bet', definition: 'Money spent on each bet before it was stopped.', readingIt: 'Lower amounts show that beliefs are being tested early. Do not treat the number itself as failure.' },
    { name: 'Revenue impact by area', definition: 'Change in revenue or retention that can fairly be linked with a funded product area.', readingIt: 'Treat it as evidence and not as proof, since several things change at the same time.' },
  ],
  sourceIds: [],
} satisfies ComponentContent
