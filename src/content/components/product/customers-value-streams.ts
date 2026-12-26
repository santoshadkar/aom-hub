import type { ComponentContent } from '@/schema'

export default {
  componentId: 'customers-value-streams',
  orgId: 'product',
  execSummary: [
    'A product company has two flows to understand: how customers get value from the product, and how an insight becomes a change that they can use.',
    'We recommend mapping both, joining them through continuous discovery, and keeping the product catalogue small enough to support well.',
    'The usual surprise is that ideas spend far longer waiting to be tested than waiting to be built.',
  ],
  purpose:
    'Understand who uses and who pays for the product, where they meet difficulty, and how quickly the company turns that knowledge into something better in their hands.',
  designQuestions: [
    { question: 'How do the needs of the buyer and the user differ?', whyItMatters: 'A product that pleases the buyer but annoys the user will sell once and lose the renewal.' },
    { question: 'At which moment does a new customer first get real value?', whyItMatters: 'Everything before that moment is effort for the customer, and many leave during it.' },
    { question: 'How often does each team speak with customers?', whyItMatters: 'If contact happens only before large projects, small wrong assumptions pile up between them.' },
    { question: 'How long does an insight take to reach users as a change?', whyItMatters: 'This elapsed time limits how fast the company can learn, whatever the speed of coding.' },
    { question: 'Which products or options still cost us effort but serve few customers?', whyItMatters: 'Old offerings use support, testing and attention that newer ones need.' },
  ],
  options: [
    {
      name: 'Research in phases',
      description: 'A central team carries out larger studies before major initiatives and shares the findings.',
      pros: ['Allows careful methods and wider samples.', 'Useful for new markets where nobody has daily contact yet.'],
      cons: ['Findings age before the teams act on them.', 'Teams receive conclusions without having met a customer.'],
      bestWhen: 'The company is entering an unfamiliar market or making a large and costly decision.',
    },
    {
      name: 'Continuous discovery in each team',
      description: 'Every product team speaks with customers regularly and runs small tests alongside delivery.',
      pros: ['Learning and building inform each other within days.', 'Engineers understand the problem and suggest simpler answers.'],
      cons: ['Teams need coaching to avoid leading questions.', 'Several teams may contact the same customers.'],
      bestWhen: 'Teams own customer outcomes and can reach users without long approval.',
    },
    {
      name: 'Data-led optimisation',
      description: 'Teams study behaviour in the product and run controlled experiments on specific steps.',
      pros: ['Shows what people do and not only what they say.', 'Suits frequent small changes to a busy journey.'],
      cons: ['Explains where people stop, but rarely why.', 'Needs enough traffic for a result to mean anything.'],
      bestWhen: 'The product has many users and a well-understood journey to improve.',
    },
  ],
  recommendedDefault: {
    choice: 'Continuous discovery in each product team, with a small research group that coaches the teams and leads the few studies that cross them.',
    why: 'Regular contact lowers the risk of building the wrong thing at small cost. Keeping a specialist group protects quality and provides depth when a decision is large.',
    changeIf: [
      'You sell to a small number of organisations: set up a customer panel so that the same people are not contacted by every team.',
      'The product has heavy traffic and stable journeys: put more effort into experiments and use interviews to explain the results.',
      'Teams do not own outcomes yet: fix team ownership first, or discovery will produce insight that nobody can use.',
    ],
  },
  steps: [
    { title: 'Describe customer groups', detail: 'Separate users, buyers and administrators. Note what each is trying to get done and what they use today.' },
    { title: 'Map the customer journey', detail: 'Go from first awareness to regular use and renewal. Mark the first moment of value and the main points where people leave.' },
    { title: 'Map the path of an idea', detail: 'Trace recent changes from the first insight to use by customers. Separate time spent testing, building and waiting.' },
    { title: 'Start a weekly customer habit', detail: 'Help each team to speak with at least a few customers in a normal week, with recruiting made easy for them.' },
    { title: 'Test before building', detail: 'For risky assumptions, agree the smallest test that could change your mind, and decide in advance what result would do so.' },
    { title: 'Tidy the product catalogue', detail: 'List products, plans and major options with their use, cost and owner. Choose some to combine or retire.' },
  ],
  inputs: [
    'Behaviour data for each stage of the customer journey',
    'Recordings or notes from interviews, sales calls and support',
    'Dates for recent ideas, from first mention to first use',
    'List of products and options with their number of active users',
  ],
  outputs: [
    'Customer journey map with the first moment of value marked',
    'Map of the idea-to-use flow with its waiting time',
    'Discovery rhythm for each product team',
    'Catalogue decisions: keep, combine or retire, with dates',
  ],
  owner: {
    accountable: 'Product director for each customer journey',
    supportedBy: ['Product managers', 'Design and research lead', 'Data analyst', 'Customer support lead'],
    note: 'Each journey needs one accountable product leader. The research lead owns the method, not the conclusions.',
  },
  templateIds: ['value-stream-map'],
  example: {
    illustrative: true,
    title: 'An invoicing tool learns why trials stall',
    context: 'A company sells an invoicing tool to small builders. Many start a trial, and few send a first invoice, which is the moment they see its value.',
    body: [
      'The team maps one recent idea, a simpler invoice form. It was built in eight days but needed 61 working days to reach users, mostly in a queue for approval and research.',
      'Weekly calls then reveal that builders stop because they lack a customer\'s tax number, not because the form is long.',
      'A clickable sketch tests a "finish later" option with six builders in one week. It goes into the product soon after, and the long form project is cancelled.',
    ],
    valueStream: {
      title: 'Path of one idea before the change',
      description: 'Six steps from insight to customer use. The idea waited longest for research time and for a place on the roadmap.',
      unit: 'working days',
      steps: [
        { name: 'Notice the problem', owner: 'Customer support', wait: 0, active: 1 },
        { name: 'Research the need', owner: 'Research group', wait: 18, active: 4 },
        { name: 'Agree the priority', owner: 'Product leaders', wait: 21, active: 1 },
        { name: 'Design a solution', owner: 'Product team', wait: 2, active: 3 },
        { name: 'Build and test', owner: 'Product team', wait: 1, active: 8 },
        { name: 'Release to everyone', owner: 'Product team', wait: 1, active: 1 },
      ],
    },
  },
  antiPatterns: [
    { name: 'Sales calls counted as research', signal: 'The evidence for a feature is that two prospects asked for it.', response: 'Treat requests as clues. Ask what problem lies behind them, and check it with people who did not ask.' },
    { name: 'Testing to confirm', signal: 'Every experiment is declared a success or explained away.', response: 'Write the result that would change your mind before the test begins.' },
    { name: 'Analytics without a question', signal: 'Teams have many dashboards and no agreement on which journey is failing.', response: 'Start from one customer problem and choose the two or three signals that describe it.' },
    { name: 'Nothing is ever retired', signal: 'Release notes only add. Testing takes longer each quarter.', response: 'Review the least used options twice a year, and give each removal an owner and a customer message.' },
  ],
  measures: [
    { name: 'Time to first value', definition: 'Time from sign-up to the first moment when a customer achieves what they came for.', readingIt: 'Compare groups of customers who joined at different times. Shorter is better only if they also stay.' },
    { name: 'Insight to use', definition: 'Elapsed time from recording an insight to customers using the related change.', readingIt: 'Split it into testing, building and waiting. Waiting is usually the part to attack.' },
    { name: 'Regular customer contact', definition: 'Teams that spoke with customers in most weeks of the last two months.', readingIt: 'This shows a habit, not quality. Listen to a sample of conversations as well.' },
    { name: 'Ideas stopped by evidence', definition: 'Ideas dropped after a small test and before any full build.', readingIt: 'A steady number shows that testing is honest. Celebrate these as money saved.' },
  ],
  regulatedNote:
    'Interviews, recordings and behaviour data may contain personal data. Agree consent, storage time and access with your privacy lead before you widen customer research.',
  sourceIds: [],
} satisfies ComponentContent
