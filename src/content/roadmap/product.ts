import type { Roadmap } from '@/schema'

export default {
  orgId: 'product',
  title: 'Transformation roadmap for a product company',
  execSummary: [
    'A product company cannot pause to transform. Begin with one or two teams, change what slows learning and let results create demand.',
    'Leaders go first. If direction and decisions do not change, new teams will only build the old list faster.',
  ],
  phases: [
    {
      id: 'discover',
      name: 'Discover',
      purpose: 'Find out what slows learning and delivery, using real examples from customers and teams.',
      weeks: 4,
      entry: [
        'The Chief Executive or a founder supports an open review.',
        'Product and technology leaders agree to look at their own part as well.',
      ],
      activities: [
        'Follow two recent features from the first idea to their real use.',
        'Ask customers and support staff which problems remain unsolved.',
        'Count dependencies, waiting decisions and time lost to old code.',
        'Complete the maturity assessment with several teams and compare the views.',
        'Discuss the findings openly with the whole company.',
      ],
      roles: [
        { role: 'Chief Product Officer', does: 'Sponsors the review, and shares the strategy as it is.' },
        { role: 'Chief Technology Officer', does: 'Provides delivery facts and an honest view of technical debt.' },
        { role: 'Product managers', does: 'Bring customer evidence and examples.' },
      ],
      deliverables: [
        'Story of two features, with delays and results',
        'Assessment scores by team, with the largest gaps',
        'List of decisions that wait for leaders',
      ],
      exit: [
        'Leaders agree on the two or three problems that matter most.',
        'One team volunteers to go first.',
        'Everybody can read the findings.',
      ],
      risks: [
        { risk: 'The review turns into a debate between product and engineering.', response: 'Follow real examples, and let the facts lead the discussion.' },
        { risk: 'Teams expect a reorganisation and stop working.', response: 'Say early what will not change in the coming months.' },
      ],
    },
    {
      id: 'design',
      name: 'Design',
      purpose: 'Sharpen strategy, team boundaries and decision rights, just enough to begin.',
      weeks: 5,
      entry: [
        'The main problems are known and accepted.',
        'At least one team is ready for a real trial.',
      ],
      activities: [
        'Write the strategy on one page, with a few bets and clear refusals.',
        'Draw team boundaries along the customer journey, and choose the first team.',
        'Publish the short list of decisions that leaders reserve.',
        'Give the first team an outcome, a budget and access to customers.',
        'Choose the few common agreements, guardrails and definitions.',
      ],
      roles: [
        { role: 'Chief Product Officer', does: 'Defines the bets, and the outcome for the first team.' },
        { role: 'Chief Technology Officer', does: 'Sets guardrails, and frees capacity for technical health.' },
        { role: 'Product trio of the first team', does: 'Shapes its charter, rhythm and first tests.' },
      ],
      deliverables: [
        'Strategy page with bets and refusals',
        'Charter for the first team',
        'Public list of reserved decisions and common agreements',
      ],
      exit: [
        'The first team can explain its outcome and its limits.',
        'It has the skills and access to work without waiting for others.',
        'Leaders have agreed how they will review learning.',
      ],
      risks: [
        { risk: 'Design continues until everything is perfect.', response: 'Fix a date for the first team to start, and design only what it needs.' },
        { risk: 'The strategy avoids hard choices.', response: 'Ask leaders to name one attractive idea that they will stop.' },
      ],
    },
    {
      id: 'pilot',
      name: 'Pilot',
      purpose: 'Let one or two teams own a customer problem from discovery to live support, and show what changes.',
      weeks: 12,
      entry: [
        'The first team has its outcome, people and customer access.',
        'Leaders have cleared other requests from the team\'s list.',
      ],
      activities: [
        'Talk with customers every week, and test the riskiest beliefs first.',
        'Release small changes, and check the effect of each important one.',
        'Improve tests, monitoring and switches along the way.',
        'Hold short learning reviews with leaders every two weeks.',
        'Share stories in the monthly demo, including ideas that were dropped.',
      ],
      roles: [
        { role: 'Product trio', does: 'Leads discovery, and decides what to build or drop.' },
        { role: 'Product team', does: 'Builds, releases and supports its part.' },
        { role: 'Platform group', does: 'Removes repeated obstacles for the first teams.' },
        { role: 'Chief Product Officer', does: 'Protects focus, and asks about learning first.' },
      ],
      deliverables: [
        'Evidence of changed customer behaviour, or a clear lesson',
        'Improved release path that others can use',
        'Practical notes for the next teams',
      ],
      exit: [
        'The team has changed its plan because of evidence.',
        'Customer behaviour has moved, or a weak idea was stopped early.',
        'The team releases without asking for permission.',
        'Other teams ask to work this way.',
      ],
      risks: [
        { risk: 'Leaders add urgent features to the pilot team.', response: 'Send each request to the bet review, and show what it would displace.' },
        { risk: 'The first team is so special that nobody can copy it.', response: 'Choose an ordinary team for the second trial.' },
      ],
    },
    {
      id: 'scale',
      name: 'Scale',
      purpose: 'Move the remaining teams in small groups, while the platform and leadership habits grow with them.',
      weeks: 26,
      entry: [
        'The pilot has shown results that other teams believe.',
        'The platform supports the most frequent needs of the first teams.',
      ],
      activities: [
        'Redraw boundaries for the next two or three teams at a time.',
        'Fund lasting teams for the year, and new bets in stages.',
        'Start the quarterly bet review and the outcome review.',
        'Offer common release, testing and data services through the platform.',
        'Introduce expert and manager paths with craft communities.',
      ],
      roles: [
        { role: 'Chief Executive', does: 'Changes funding, and keeps the number of bets small.' },
        { role: 'Engineering leads', does: 'Help teams to separate their code and release alone.' },
        { role: 'Craft leads', does: 'Coach people and keep standards alive between teams.' },
        { role: 'Data lead', does: 'Provides shared definitions and trusted views.' },
      ],
      deliverables: [
        'Team map with owners and boundaries',
        'Funding model for teams and bets',
        'Platform services that teams choose to use',
        'Career paths and active communities',
      ],
      exit: [
        'Most teams own an outcome and release alone.',
        'Leaders have stopped at least one bet on evidence.',
        'Dependencies between teams are fewer than at the start.',
        'New employees make a useful change within weeks.',
      ],
      risks: [
        { risk: 'Structure changes faster than the code allows.', response: 'Move a boundary only when the software can follow within a quarter.' },
        { risk: 'The platform becomes a new queue.', response: 'Measure how long teams wait for it, and build self-service first.' },
      ],
    },
    {
      id: 'sustain',
      name: 'Sustain',
      purpose: 'Keep learning faster than the company grows, and remove habits that no longer help.',
      weeks: 13,
      entry: [
        'Teams, bets and reviews run in a steady rhythm.',
        'Leaders use the same questions in every review.',
      ],
      activities: [
        'Repeat the assessment twice a year, team by team.',
        'Test the links in the metric tree, and retire weak measures.',
        'Repay the most expensive technical debt every quarter.',
        'Review reserved decisions, rules and tools, and remove some of them.',
      ],
      roles: [
        { role: 'Executive team', does: 'Checks strategy and its own behaviour each quarter.' },
        { role: 'Product teams', does: 'Improve their way of working and share it.' },
        { role: 'Head of People', does: 'Listens to newcomers, and refreshes roles and paths.' },
      ],
      deliverables: [
        'Half-yearly view of maturity by team',
        'Updated strategy, metric tree and guardrails',
        'List of rules and tools that were removed',
      ],
      exit: [
        'Teams change direction on evidence without a crisis.',
        'Speed of learning is stable while the company grows.',
        'New leaders adopt the same habits.',
      ],
      risks: [
        { risk: 'Growth brings back approvals and large plans.', response: 'Ask of each new rule which team suffers without it.' },
        { risk: 'Success makes the company deaf to customers.', response: 'Keep weekly customer contact for every leader as well as for teams.' },
      ],
    },
  ],
  notes: [
    'Start the next group of teams when the last one is stable, whatever the plan says.',
    'If the company is in danger, postpone the wider change and use the first two phases to concentrate on a single bet.',
  ],
} satisfies Roadmap
