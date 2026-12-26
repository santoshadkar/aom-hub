import type { ComponentContent } from '@/schema'

export default {
  componentId: 'roles-decision-rights',
  orgId: 'product',
  execSummary: [
    'As a product company grows, decisions once made across a desk begin to need meetings. People then ask permission for things that nobody meant to control.',
    'We recommend giving each product team a trio of product, design and engineering leads who decide most matters together, with one person named for each type of decision.',
    'Leaders keep the few choices that are expensive to reverse, and publish which ones those are.',
  ],
  purpose:
    'Keep decisions close to the people with the best information as the company grows, avoid overlap between product and engineering leadership, and reserve senior attention for choices that are hard to undo.',
  designQuestions: [
    { question: 'Which decisions can be reversed cheaply, and which cannot?', whyItMatters: 'Reversible choices deserve speed. Only the others justify a wider discussion.' },
    { question: 'Are product manager and Product Owner one role or two in our company?', whyItMatters: 'Splitting them can separate customer knowledge from daily choices. Joining them can overload one person.' },
    { question: 'Where does engineering have the final word?', whyItMatters: 'If technical health always yields to features, the cost appears later as slower delivery.' },
    { question: 'Which choices must be the same across the whole product?', whyItMatters: 'Pricing, brand and data definitions confuse customers when each team decides alone.' },
    { question: 'Can a founder still change a team\'s priority in conversation?', whyItMatters: 'If so, that is the real decision system, whatever the document says.' },
  ],
  options: [
    {
      name: 'Product manager decides',
      description: 'The product manager has the final word on what is built. Design and engineering advise.',
      pros: ['Clear and quick, with one accountable person.', 'Easy for the rest of the company to understand.'],
      cons: ['Design and engineering may stop offering challenge.', 'Quality depends heavily on one person\'s judgement.'],
      bestWhen: 'Teams are small and product managers are experienced.',
    },
    {
      name: 'Product trio',
      description: 'Leads for product, design and engineering explore and decide together. Each has the final word in one area.',
      pros: ['Balances value, usability and feasibility early.', 'Continues to work when one of the three is away.'],
      cons: ['Needs trust and regular time together.', 'Can become a small committee if areas are not defined.'],
      bestWhen: 'Teams do their own discovery and own a customer outcome.',
    },
    {
      name: 'Separate product manager and Product Owner',
      description: 'A product manager handles market and strategy. A Product Owner manages the daily backlog with one or more teams.',
      pros: ['Allows depth in both market work and daily support.', 'Can help with large products that have many outside parties.'],
      cons: ['Customer insight is passed on second hand.', 'Teams are unsure whose priority counts.'],
      bestWhen: 'One product needs several teams and heavy contact with outside partners.',
    },
  ],
  recommendedDefault: {
    choice: 'A product trio in every team, with the product manager also acting as Product Owner, and a short public list of decisions reserved for leaders.',
    why: 'It joins customer knowledge with daily choices and gives design and engineering a real voice. Publishing the reserved list removes most of the uncertainty that sends small decisions upwards.',
    changeIf: [
      'The company has a single team: let the founder or product manager decide, and postpone the formal structure.',
      'One product manager serves more than two teams: hire or split the area, because the trio cannot work with a visitor.',
      'Your product is a platform for other developers: consider an engineer with product skills in the product role.',
    ],
  },
  steps: [
    { title: 'Collect decisions that hurt', detail: 'Ask teams for recent choices that were slow, reopened or made twice. Look for types, not incidents.' },
    { title: 'Sort by cost of reversal', detail: 'Place each type on a scale from easily undone to very costly. Let teams keep everything at the easy end.' },
    { title: 'Name one decider for each type', detail: 'Assign product, design or engineering lead within the trio, or a named leader outside it. Avoid joint names.' },
    { title: 'Publish the reserved list', detail: 'State the few decisions kept by leaders, such as pricing changes or a new core technology, and how to ask for one.' },
    { title: 'Agree how to disagree', detail: 'Set a time limit for discussion, a person who breaks ties and a place where the reasoning is recorded.' },
    { title: 'Coach leaders to hold back', detail: 'Ask leaders to answer routine requests with "What would you do?" and to note each time they step in.' },
  ],
  inputs: [
    'Recent examples of slow or repeated decisions',
    'Current job descriptions in product, design and engineering',
    'Areas where the product must be consistent for customers',
    'Founders\' and executives\' own view of what they must decide',
  ],
  outputs: [
    'Role descriptions for the trio with each person\'s final word',
    'Public list of reserved decisions with their owners',
    'Simple decision log that anyone can search',
    'Agreed way to settle disagreements within a set time',
  ],
  owner: {
    accountable: 'Chief Product Officer',
    supportedBy: ['Chief Technology Officer', 'Head of Design', 'Founders', 'Engineering managers'],
    note: 'One leader answers for the whole set of rights. The Chief Technology Officer has the final word on the part that covers engineering decisions.',
  },
  templateIds: ['raci', 'decision-rights-matrix'],
  example: {
    illustrative: true,
    title: 'A recipe app stops asking its founder',
    context: 'A recipe app has six product teams. Its founder still approves every change to the home screen, and changes wait about two weeks for a slot.',
    body: [
      'Teams list 40 recent decisions. The founder agrees that only four were costly to reverse: pricing, brand, sharing data with partners and entering a new country.',
      'Everything else passes to the trios. The home screen team receives two rules to respect, on loading speed and on the number of promoted items.',
      'In the first month the founder steps in twice and writes the reason each time in the decision log. One reason leads to a third rule, and the other is withdrawn.',
    ],
  },
  antiPatterns: [
    { name: 'Permission by habit', signal: 'A team asks in a chat channel whether it may change the text on a button.', response: 'Point to the reserved list, and thank the team for the next decision it makes alone.' },
    { name: 'The hallway override', signal: 'An executive comment in passing becomes the top item by the afternoon.', response: 'Let anyone suggest, but only the named decider may change the order. Record the exceptions.' },
    { name: 'Engineering as a supplier', signal: 'Engineers first see an idea when they are asked for an estimate.', response: 'Bring the engineering lead into discovery, and give that person the final word on technical health.' },
    { name: 'Consensus or nothing', signal: 'A choice between two similar designs has taken three meetings.', response: 'Name the decider, set a time limit and prefer a quick test over another discussion.' },
  ],
  measures: [
    { name: 'Decisions escalated', definition: 'Choices sent to leaders that were not on the reserved list.', readingIt: 'Read the examples. They show either an unclear list or a leader who still wants to be asked.' },
    { name: 'Time to decide', definition: 'Time from raising a significant choice to recording the decision in the log.', readingIt: 'Look at costly and easily reversed choices separately, because they should not take the same time.' },
    { name: 'Decisions reopened', definition: 'Decisions discussed again without new evidence.', readingIt: 'Frequent repeats suggest that people were not heard the first time or do not accept the decider.' },
  ],
  sourceIds: ['scrum-guide-2020'],
} satisfies ComponentContent
