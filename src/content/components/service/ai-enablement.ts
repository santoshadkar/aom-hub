import type { ComponentContent } from '@/schema'

export default {
  componentId: 'ai-enablement',
  orgId: 'service',
  execSummary: [
    'AI can shorten many tasks in a service firm. It also raises three questions that clients will ask: where does our data go, who owns the result, and why is the price the same?',
    'We recommend using AI only within each client\'s written consent, with a named person who reviews every result, and a clear answer on ownership and on how savings are shared.',
    'Raise the subject before the client does. Hidden use of AI costs more trust than any tool can return.',
  ],
  purpose:
    'Allow pods to benefit from AI safely and openly, within the limits set by each client, while protecting confidential data, intellectual property (IP) and the skills of the people involved.',
  designQuestions: [
    { question: 'What has each client allowed, in writing?', whyItMatters: 'Silence is not consent. Some contracts already forbid sending any data to outside services.' },
    { question: 'Who owns code or text that was produced with AI?', whyItMatters: 'Law differs between countries and is still developing. The contract needs a position.' },
    { question: 'If work takes half the time, what do we charge?', whyItMatters: 'Pricing by the hour punishes the firm for improving. Clients will notice sooner or later.' },
    { question: 'Who checks a result, and are they able to notice a mistake?', whyItMatters: 'Fluent text hides errors. A reviewer without knowledge of the subject offers no protection.' },
    { question: 'How will juniors learn if AI does their usual tasks?', whyItMatters: 'Today\'s simple work trains the experts whom clients will need in five years.' },
    { question: 'How will AI change the size of a pod, and what will we say to a client who asks for fewer people?', whyItMatters: 'If price depends on the number of people, each gain becomes a discount. Decide on your position before the question comes.' },
  ],
  options: [
    {
      name: 'No AI on client work',
      description: 'AI is limited to internal tasks such as drafting training material.',
      pros: ['Very low risk of breaking confidentiality.', 'Simple to explain to clients and pods.'],
      cons: ['Some people will use it anyway, unseen.', 'Competitors may deliver faster.'],
      bestWhen: 'Contracts forbid it, or as a brief pause while rules are written.',
    },
    {
      name: 'Consent by client',
      description: 'Each contract states permitted tools, data and tasks. Pods follow the narrower of the firm\'s and the client\'s rules.',
      pros: ['Transparent, and suited to each client\'s comfort.', 'Creates a basis for joint learning.'],
      cons: ['Different rules for different pods.', 'Older contracts have to be amended.'],
      bestWhen: 'The firm serves clients with varied rules, as most do.',
    },
    {
      name: 'AI-based service offers',
      description: 'The firm sells services that are designed around AI, with prices based on results.',
      pros: ['New source of income and learning.', 'Price is separated from hours.'],
      cons: ['Requires strong skills in testing and support.', 'Responsibility for errors must be very clear.'],
      bestWhen: 'The firm has proven the approach with a few willing clients.',
    },
  ],
  recommendedDefault: {
    choice: 'Consent by client, recorded in the contract, on top of a firm-wide list of approved tools and three groups of use: prohibited, permitted with guardrails, and allowed.',
    why: 'Written consent protects both companies and invites a useful conversation. Three groups are easy to remember on a busy day and leave room for new uses.',
    changeIf: [
      'The client provides its own AI tools: use those, under the client\'s rules, and keep your own out of its environment.',
      'The client refuses all use: respect it fully, and tell the pod how to recognise AI features built into ordinary tools.',
      'Work involves sensitive personal data: allow only tools running in an environment that the client has approved.',
    ],
  },
  steps: [
    { title: 'Find out what is used today', detail: 'Ask pods openly, with a promise that honest answers have no consequences. Include features inside existing tools.' },
    { title: 'Write the three groups', detail: 'Involve delivery, security, legal and two pod members. Give examples from real tasks for each group.' },
    { title: 'Choose approved tools', detail: 'Check where data is processed, whether it trains a model, and what happens to it afterwards.' },
    { title: 'Agree terms with clients', detail: 'Cover permitted uses, data, ownership, disclosure, review and the way savings are shared.' },
    { title: 'Name the reviewer', detail: 'For every kind of result, decide which person checks it and what they look for.' },
    { title: 'Test on real tasks', detail: 'Compare a few tasks with and without AI, including the time needed for checking and repair.' },
    { title: 'Protect learning', detail: 'Let juniors attempt a task first, compare it with the AI result and explain the differences.' },
  ],
  referenceTables: [
    {
      title: 'AI by role',
      caption: 'Where AI may help in a client engagement, once the client has agreed, and what stays with a person',
      columns: ['Role', 'AI can help to', 'A person must'],
      rows: [
        ['Account lead', 'Prepare a meeting from approved notes', 'Judge the relationship and make every promise'],
        ['Proxy Product Owner', 'Draft stories and examples from a conversation', 'Confirm the meaning with the client'],
        ['Delivery lead', 'Notice patterns in delays and risks', 'Decide on staffing, terms and what to tell the client'],
        ['Developer', 'Suggest code, tests and explanations of old systems', 'Understand, test and take responsibility for each change'],
        ['Tester', 'Propose test cases and data without real names', 'Choose what matters and investigate surprises'],
        ['Scrum Master', 'Summarise themes from a retrospective, with the pod\'s consent', 'Read the room and protect confidences'],
      ],
    },
    {
      title: 'Effect on team size and skills',
      caption: 'Our opinion on how pods may change. Test it on your own work before you change a team or a contract',
      columns: ['Area', 'What may change', 'Take care'],
      rows: [
        ['Pod size', 'A smaller pod may cover the same scope, or the same pod may do more', 'Reduce only after several cycles of evidence, including review time'],
        ['Mix of experience', 'More review and design, and less routine work', 'Keep places for juniors, or there will be no seniors later'],
        ['Skills to build', 'Clear problem descriptions, testing, security and judging results', 'Plan learning time in the contract'],
        ['Role borders', 'Analysts, developers and testers take over parts of each other\'s work', 'Keep one named person for each result'],
        ['Offer to the client', 'From hours to capacity or outcomes', 'Agree on how gains are shared before you measure them'],
      ],
    },
  ],
  inputs: [
    'Contract terms on data, IP and subcontracted services',
    'Present AI use reported by pods',
    'Security review of candidate tools',
    'Views of clients about AI in their work',
  ],
  outputs: [
    'AI policy with three groups and examples',
    'Standard contract clause on AI use',
    'Approved tool list with permitted data',
    'Review duty for each type of result',
    'Position on pod size, skills and pricing when AI is used',
  ],
  owner: {
    accountable: 'Head of Delivery, with one named AI lead',
    supportedBy: ['Legal counsel', 'Head of Security and Risk', 'Competency leads', 'Commercial Director'],
    note: 'The delivery lead of each account is responsible for keeping within the client\'s consent.',
  },
  templateIds: ['ai-use-case-sheet', 'agile-contract-checklist'],
  example: {
    illustrative: true,
    title: 'Asking before being asked',
    context: 'A pod maintains an old ticket system for a chain of swimming pools. Two developers already use an AI assistant to understand the code.',
    body: [
      'The delivery lead stops this for a week and speaks with the client. The client had wondered about it but did not know how to begin.',
      'They agree in writing: an approved tool without storage of prompts, no visitor data, and a second developer reviews each change. The client receives a third of the time saved as extra capacity.',
      'After two months the pod reports honestly. Explaining old code became much quicker. Generated tests looked good and missed the seasonal prices, so testers now write those cases first.',
    ],
  },
  antiPatterns: [
    { name: 'Secret assistance', signal: 'People say in private that they use AI, and the client has never been told.', response: 'Offer an amnesty, stop prohibited uses and speak with the client in the same week.' },
    { name: 'Confidential text in a public tool', signal: 'Someone pastes a client\'s contract into a free website to obtain a summary.', response: 'Treat it as an incident. Then provide an approved tool that is just as easy.' },
    { name: 'Savings at the expense of quality', signal: 'The price falls because of AI, but no time is planned for review.', response: 'Include checking time in each estimate, and show it to the client.' },
    { name: 'Pilots without an end', signal: 'Six tools are being tried, and nobody has decided about any of them.', response: 'Set a question, a date and a decision maker for each trial.' },
  ],
  measures: [
    { name: 'Contracts with an AI position', definition: 'Active contracts that state what is permitted, including those that permit nothing.', readingIt: 'Start with the clients whose data is most sensitive.' },
    { name: 'Net effect on a task', definition: 'Time saved on a type of task after checking and repair are included.', readingIt: 'Use it to choose tasks. Do not use it to compare people.' },
    { name: 'Errors found in review', definition: 'Kinds of mistake that reviewers find in results produced with AI.', readingIt: 'If none are ever found, look at the reviews. They may have become a formality.' },
  ],
  regulatedNote:
    'If a client operates in the European Union, check with counsel whether an intended use falls under the high-risk rules of the AI Act. According to the European Commission, those for listed uses such as recruitment apply from 2 December 2027.',
  sourceIds: ['dora-ai-stance', 'nist-ai-rmf', 'eu-ai-act'],
} satisfies ComponentContent
