import type { ComponentContent } from '@/schema'

export default {
  componentId: 'governance',
  orgId: 'product',
  execSummary: [
    'Young product companies tend to have too little governance until a painful incident, after which they add too much.',
    'We recommend a quarterly review of product bets, a small set of automatic guardrails for releases, and open written decisions in place of approval meetings.',
    'Good governance here means that a team can release on an ordinary day without asking anyone, and that leaders can still sleep.',
  ],
  purpose:
    'Let teams release often and safely, give leaders an honest view of whether bets are working, and add control only where the damage from a mistake would be serious.',
  designQuestions: [
    { question: 'What is the worst thing a single release could do to our customers?', whyItMatters: 'The answer shows where real protection is needed. Everything else can be lighter.' },
    { question: 'Do leaders review progress on plans or evidence about bets?', whyItMatters: 'A review of plans asks "Is it late?". A review of bets asks "Is it still worth doing?".' },
    { question: 'Which checks could the delivery pipeline carry out on every change?', whyItMatters: 'A check that runs each time is stronger than a meeting that samples now and then.' },
    { question: 'How do teams learn about decisions made elsewhere?', whyItMatters: 'Open written decisions prevent many meetings and help new people understand the past.' },
    { question: 'Which rules were added after an incident and never questioned again?', whyItMatters: 'Old rules pile up quietly. Some protect against a system that no longer exists.' },
    { question: 'When should a team call for help, and what will leaders do when it does?', whyItMatters: 'If a call for help brings blame or a take-over, teams will wait too long to make it.' },
  ],
  options: [
    {
      name: 'Trust and conversation',
      description: 'Few formal forums. Teams talk to one another and to founders when something matters.',
      pros: ['Very fast, with almost no overhead.', 'Fits a culture where everyone knows the whole product.'],
      cons: ['Depends on memory and personal contacts.', 'Fails without warning as the company passes a certain size.'],
      bestWhen: 'There are only a few teams and customers would tolerate an occasional mistake.',
    },
    {
      name: 'Guardrails and bet reviews',
      description: 'Automatic checks protect releases. Leaders meet each quarter to continue, change or stop product bets.',
      pros: ['Speed and safety improve together.', 'Gives senior time to choices about direction.'],
      cons: ['Needs investment in testing and monitoring first.', 'Leaders must accept seeing work that is still uncertain.'],
      bestWhen: 'Several teams release independently and the company can fund good engineering.',
    },
    {
      name: 'Release and architecture boards',
      description: 'Central groups review designs and approve each release.',
      pros: ['Reassures customers who ask about formal control.', 'Can spot conflicts between teams before a release.'],
      cons: ['Creates large, risky batches of changes.', 'The board becomes the place where responsibility goes missing.'],
      bestWhen: 'A mistake could cause physical harm or a severe legal breach, and only for that part of the product.',
    },
  ],
  recommendedDefault: {
    choice: 'Guardrails built into the delivery pipeline, a quarterly bet review by product and technology leaders, and written decisions that everyone can read.',
    why: 'It places control where mistakes happen and senior judgement where direction is set. Teams keep their pace, and the company still has a clear record of what was decided and why.',
    changeIf: [
      'Automated tests are weak: keep a simple manual check for releases and fund the tests as a priority.',
      'You have fewer than three teams: hold the bet review as a founders\' conversation and write down the outcome.',
      'Large customers demand formal evidence: produce it from the pipeline records and avoid creating a new board.',
    ],
  },
  steps: [
    { title: 'Name the serious risks', detail: 'List the few events that would truly hurt customers or the company, such as lost data, wrong charges or a long outage.' },
    { title: 'Give each risk a guardrail', detail: 'Choose an automatic check, a limit or a way to undo the change quickly. Assign an owner to keep it working.' },
    { title: 'Make escalation easy', detail: 'Tell teams what they may settle alone, who decides when two teams disagree, and how quickly they will get an answer.' },
    { title: 'Retire old rules', detail: 'Ask which risk each existing approval covers. Remove those already covered by a guardrail.' },
    { title: 'Design the bet review', detail: 'Use one page for each bet: the belief, the evidence, the money used and a proposal. Reserve most of the time for discussion.' },
    { title: 'Write decisions in the open', detail: 'Use a short format with context, options, choice and consequences. Store it where every team can search.' },
    { title: 'Learn from incidents', detail: 'After each serious event, hold a review without blame, improve one guardrail and check that the change worked.' },
  ],
  referenceTables: [
    {
      title: 'When to escalate',
      caption: 'A recommended guide for product teams. Everything that is not listed stays in the team',
      columns: ['Situation', 'Goes to', 'What the team brings'],
      rows: [
        ['Two teams want different things from the same part', 'The two team leads first, then one product leader', 'Both options, with the effect on customers'],
        ['Evidence speaks against an active bet', 'The owner of the bet, without waiting for the review', 'What was learned, and a proposal to change or stop'],
        ['A guardrail blocks an important release', 'The owner of the guardrail', 'The risk, a safer way and the date'],
        ['Customers are harmed right now', 'The person on call, who may switch the feature off', 'Facts afterwards, in the incident review'],
        ['A large customer demands an exception', 'Chief Product Officer', 'The general need behind the request'],
      ],
    },
  ],
  inputs: [
    'Incident history and known weak points in the product',
    'Current approval steps for design and release',
    'Product bets with their beliefs and signals',
    'Security and privacy promises made to customers',
  ],
  outputs: [
    'Risk list, each with a guardrail and an owner',
    'Quarterly bet review with a standard one-page format',
    'Searchable record of significant decisions',
    'List of retired approvals with the date and reason',
    'Short escalation guide that every team knows',
  ],
  owner: {
    accountable: 'Chief Technology Officer for release guardrails, and Chief Product Officer for bet reviews',
    supportedBy: ['Security lead', 'Platform group', 'Finance lead', 'Customer support lead'],
    note: 'Two topics, each with one accountable leader. Keep them separate, because release safety and product direction need different discussions.',
  },
  templateIds: ['forum-charter', 'decision-rights-matrix'],
  example: {
    illustrative: true,
    title: 'After a pricing error',
    context: 'A ticketing website once charged some customers twice after a release. Since then, a weekly board has approved every change, and releases have grown larger.',
    body: [
      'The leaders ask what would have caught the error. The answer is a test on real payment patterns and a gradual release, not the board.',
      'They add both to the pipeline for payment changes. Other changes need a colleague\'s review and a quick way to switch the feature off.',
      'The weekly board ends. Its members now meet each quarter to review four product bets, and at the first review they stop one.',
    ],
  },
  antiPatterns: [
    { name: 'One incident, one new form', signal: 'After each problem, another approval appears, and none is ever removed.', response: 'Improve a guardrail in place of adding a signature, and set a review date for every rule.' },
    { name: 'The demo in disguise', signal: 'The bet review is a run of polished demonstrations with applause and no decisions.', response: 'Send the material beforehand and begin with the question "Continue, change or stop?".' },
    { name: 'Freedom without a safety net', signal: 'Teams release at will, but nobody would notice a failure until customers complain.', response: 'Fund monitoring and quick reversal before you promote team freedom any further.' },
    { name: 'Secret decisions', signal: 'Teams discover a change of direction from a job advert or a customer.', response: 'Publish decisions on the same day, with the reasons, even when they are uncomfortable.' },
  ],
  measures: [
    { name: 'Releases without approval meetings', definition: 'Share of production changes that passed through guardrails alone.', readingIt: 'Read it beside the failure measures. More freedom should not bring more harm to customers.' },
    { name: 'Time to undo', definition: 'Time from noticing a harmful change to restoring the service for customers.', readingIt: 'This is the safety net that makes lighter control acceptable. Practise it when nothing is wrong.' },
    { name: 'Bets changed or stopped', definition: 'Number of bets altered or ended at each quarterly review, with the evidence used.', readingIt: 'None for a whole year suggests that the review is for show.' },
  ],
  regulatedNote:
    'If parts of the product are regulated, apply stricter guardrails to those parts only. Separating them in the architecture can keep the rest of the product light.',
  sourceIds: [],
} satisfies ComponentContent
