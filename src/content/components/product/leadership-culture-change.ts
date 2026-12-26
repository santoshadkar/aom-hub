import type { ComponentContent } from '@/schema'

export default {
  componentId: 'leadership-culture-change',
  orgId: 'product',
  execSummary: [
    'Many product companies grew through the instincts of a few people. The same habits hold them back when ten teams wait for those people to decide.',
    'We recommend that founders and executives explain direction in depth, ask what was learned before asking what was shipped, and end weak bets without blame.',
    'Culture is set by what leaders do in the week when the numbers are bad.',
  ],
  purpose:
    'Help leaders to move from making product decisions to creating the conditions for good ones, and keep curiosity and candour alive while the company grows.',
  designQuestions: [
    { question: 'Which product decisions still wait for a founder?', whyItMatters: 'Each one has a good history. Together they set the speed of the whole company.' },
    { question: 'What is the first question that leaders ask in a review?', whyItMatters: 'Teams prepare for that question. If it is about dates, they will bring dates.' },
    { question: 'Can a team tell the company that its big idea did not work?', whyItMatters: 'If failure is hidden, other teams will repeat it and bets will never end.' },
    { question: 'What did we value at 20 people that we want to keep at 200?', whyItMatters: 'Some habits scale and others do not. Without a choice, chance will decide.' },
    { question: 'How do leaders react to news that contradicts their opinion?', whyItMatters: 'Evidence stops travelling upwards when it is unwelcome at the top.' },
  ],
  options: [
    {
      name: 'Founder-led product',
      description: 'Founders stay close to details and decide on most product questions themselves.',
      pros: ['Strong and consistent vision.', 'Quick, bold decisions in the early years.'],
      cons: ['Teams learn to guess what the founder wants.', 'Depends on the time and health of one person.'],
      bestWhen: 'The company has one product and only a few teams.',
    },
    {
      name: 'Context, not control',
      description: 'Leaders set direction, limits and quality. Teams decide on solutions and show their reasoning.',
      pros: ['Allows many teams to move at once.', 'Develops the next generation of leaders.'],
      cons: ['Requires leaders to explain far more than before.', 'Early decisions by teams may be weaker.'],
      bestWhen: 'Teams have access to customers and data, and strategy is clear.',
    },
    {
      name: 'Professional management layer',
      description: 'The company hires experienced managers and introduces formal goals and processes.',
      pros: ['Brings knowledge of larger organisations.', 'Relieves the founders of coordination.'],
      cons: ['Imported processes can suffocate curiosity.', 'Early employees may feel pushed aside.'],
      bestWhen: 'Growth has clearly outrun the present leadership, and founders support the change.',
    },
  ],
  recommendedDefault: {
    choice: 'Leaders provide context and limits, teams decide, and founders keep a short public list of topics in which they stay directly involved.',
    why: 'It keeps the energy of the founders where it matters most, and makes their involvement predictable. Teams gain room to learn and know exactly where the edges are.',
    changeIf: [
      'The company is fighting for survival: concentrate decisions for a limited time, and announce when this will end.',
      'Teams lack experience: have leaders join the team\'s discussions as coaches before they step back.',
      'Strategy is unclear: repair that first, because freedom without direction only spreads people thinly.',
    ],
  },
  steps: [
    { title: 'Track real decisions', detail: 'For two weeks, note each product decision that went to an executive and why. Discuss the list with them.' },
    { title: 'Publish the reserved topics', detail: 'Founders name perhaps three areas, such as brand, pricing or the core interaction. Everything else belongs to teams.' },
    { title: 'Change the review questions', detail: 'Start with "What did you learn?" and "What would change your mind?", and only then talk about progress.' },
    { title: 'Build psychological safety on purpose', detail: 'Show that it is safe to be wrong. Share your own changed opinions, react calmly to weak results and never use a failed test in a performance review.' },
    { title: 'End a bet in public', detail: 'Choose one weak bet, stop it, thank the team and describe what the company knows now.' },
    { title: 'Take resistance seriously', detail: 'Early employees often resist because they see a risk that others miss. Ask for the risk, and separate it from the wish to keep things as they were.' },
    { title: 'Write the culture as behaviour', detail: 'Replace value words with examples of what people do here on a difficult day. Collect them from several teams.' },
    { title: 'Coach the leaders', detail: 'Give each executive a person who tells them, after meetings, how their reactions were received.' },
  ],
  referenceTables: [
    {
      title: 'Questions that shape culture',
      caption: 'How small changes in a leader\'s question change what teams bring',
      columns: ['In place of', 'Ask', 'What it invites'],
      rows: [
        ['When will it ship?', 'What are we trying to find out next?', 'Learning before commitment'],
        ['Why did this fail?', 'What do we know now that we did not know before?', 'Honest results'],
        ['Who approved this?', 'What information did the team have?', 'Better context for the next choice'],
        ['Can we add one more thing?', 'What could we leave out and still solve the problem?', 'Focus'],
        ['Do the numbers support my idea?', 'Which evidence speaks against it?', 'Candour towards senior people'],
      ],
    },
    {
      title: 'Handling resistance as the company grows',
      caption: 'Typical reactions to new ways of leading, and how to respond',
      columns: ['Who', 'What they may lose', 'How to respond'],
      rows: [
        ['Founders', 'Closeness to the product, and speed', 'Agree on reserved topics, and offer regular time with teams and customers'],
        ['Early engineers', 'Influence that came from knowing everything', 'Give them hard problems and an expert path, and ask them to teach'],
        ['Product managers', 'The safety of a list from above', 'Coach them on outcomes, and accept a few weak first attempts'],
        ['Sales leaders', 'Promises that they could make alone', 'Show likely releases with confidence levels, and give fast answers'],
        ['Team leads', 'Control over each task', 'Praise results that they did not direct'],
      ],
    },
  ],
  inputs: [
    'Record of decisions that reached executives',
    'Strategy, active bets and their state',
    'Honest feedback on meetings with leaders',
    'Stories from early and recent employees',
  ],
  outputs: [
    'Public list of topics reserved for founders',
    'Common review questions used by all leaders',
    'Culture described through concrete behaviour',
    'Communication plan for stopped and started bets',
  ],
  owner: {
    accountable: 'Chief Executive',
    supportedBy: ['Founders', 'Chief Product Officer', 'Chief Technology Officer', 'Head of People'],
    note: 'If the Chief Executive is also a founder, ask a trusted board member or coach to give them direct feedback.',
  },
  templateIds: ['change-communication-plan', 'stakeholder-map'],
  example: {
    illustrative: true,
    title: 'A founder writes a short list',
    context: 'The founder of a company with a sleep tracking app reviews every screen before release. Nine teams wait up to two weeks for her comments.',
    body: [
      'The team counts 63 decisions in a fortnight. The founder is shocked, and also proud of the quality she has protected.',
      'She keeps three topics: the morning summary screen, health claims and pricing. For everything else she writes four pages on what good quality means, with examples.',
      'The first month brings one weak release and many good ones. In the following review she asks what the team learned from the weak one, and the room becomes noticeably more relaxed.',
    ],
  },
  antiPatterns: [
    { name: 'The swoop', signal: 'An executive ignores a team for weeks and then changes its direction in one meeting.', response: 'Agree on when leaders give input, and ask them to join early or accept the outcome.' },
    { name: 'Values on the wall', signal: 'Posters praise courage, and the last person who disagreed has left.', response: 'Take the posters down, and discuss two recent moments in which the values were tested.' },
    { name: 'Failure theatre', signal: 'The company celebrates small harmless failures, and never mentions the expensive ones.', response: 'Let an executive present their own costly mistake first.' },
    { name: 'Nostalgia as a strategy', signal: 'Early employees answer each new idea with "that is not how we built this company".', response: 'Ask which need the old way served, and design a version that works at the present size.' },
  ],
  measures: [
    { name: 'Decisions that wait for executives', definition: 'Product decisions outside the reserved list that still reached an executive in a month.', readingIt: 'Ask why each one travelled upwards. Missing context is the usual reason.' },
    { name: 'Bets ended without blame', definition: 'Stopped bets whose team members say that they were treated fairly.', readingIt: 'Talk with them a month later. Their next proposal shows whether they still take risks.' },
    { name: 'Understanding of the strategy', definition: 'Share of people who can explain in their own words what the company will not do.', readingIt: 'Ask a few people from different teams each quarter. Unclear answers are feedback for leaders.' },
  ],
  sourceIds: ['dora-culture'],
} satisfies ComponentContent
