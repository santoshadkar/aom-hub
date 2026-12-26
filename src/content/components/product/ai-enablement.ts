import type { ComponentContent } from '@/schema'

export default {
  componentId: 'ai-enablement',
  orgId: 'product',
  execSummary: [
    'A product company meets AI in two places: inside the product that customers use, and in the daily work of its teams. Each needs different rules.',
    'We recommend starting from customer problems and not from the technology, testing every AI feature on real tasks before launch, and keeping people in charge where errors matter.',
    'Faster building makes the question "should we build this?" more valuable than ever.',
  ],
  purpose:
    'Help teams to use AI where it improves the product or their work, with honest tests, clear limits and respect for customers, and avoid features that exist only to mention AI.',
  designQuestions: [
    { question: 'Would customers want this feature if we did not mention AI?', whyItMatters: 'The question separates real needs from fashion.' },
    { question: 'How often may it be wrong, and what happens to the customer then?', whyItMatters: 'A wrong film suggestion is harmless. A wrong dosage is not. The design must follow the harm.' },
    { question: 'How will we know that quality has dropped?', whyItMatters: 'Results can change with new models, data or customer behaviour, although no one touched the code.' },
    { question: 'What does each use cost when thousands of people use it?', whyItMatters: 'Unlike most software, each request can carry a noticeable cost that eats into the price.' },
    { question: 'If building becomes faster, where is the next bottleneck?', whyItMatters: 'Usually it is discovery, review or customer attention. More output may make it worse.' },
    { question: 'Should faster building lead to smaller teams, more teams or better products?', whyItMatters: 'It is a strategic choice. If nobody makes it, the time gained will fill with more features.' },
  ],
  options: [
    {
      name: 'AI group for the whole company',
      description: 'A central team builds all AI features and advises the others.',
      pros: ['Concentrates scarce expertise.', 'Common methods from the beginning.'],
      cons: ['Becomes a queue for each product team.', 'Distant from customer problems.'],
      bestWhen: 'Expertise is rare, and only one or two features are planned.',
    },
    {
      name: 'Every team for itself',
      description: 'Product teams choose models and build features independently.',
      pros: ['Close to customers and quick to learn.', 'No waiting for others.'],
      cons: ['Duplicate work on safety, cost and testing.', 'Customers meet inconsistent behaviour.'],
      bestWhen: 'The company is small, or during a short period of exploration.',
    },
    {
      name: 'Teams build, platform supports',
      description: 'Teams own their AI features. The platform group provides access to models, testing tools, cost limits and safety checks.',
      pros: ['Combines customer knowledge with shared safeguards.', 'Changing a model happens in one place.'],
      cons: ['The platform needs time to mature.', 'Teams must learn new testing skills.'],
      bestWhen: 'Several teams have promising uses.',
    },
  ],
  recommendedDefault: {
    choice: 'Product teams own AI features, the platform group supplies safe access and testing tools, and a short policy guides the use of AI in daily work.',
    why: 'Features stay tied to customer problems, and difficult common tasks are solved once. A short policy lets people experiment without fear of crossing an invisible line.',
    changeIf: [
      'AI is the core of the product: build deep expertise in every team, and treat model quality as a company-level measure.',
      'Errors could cause serious harm: keep a person in the decision, or do not launch.',
      'The platform group is not ready: let one team go first, and extract the shared parts afterwards.',
    ],
  },
  steps: [
    { title: 'Collect problems first', detail: 'Ask teams which customer problems remain unsolved because they need judgement, language or prediction. Rank them by value.' },
    { title: 'Define good enough', detail: 'Before building, collect real examples with the answers that you would accept. Include difficult and unfair cases.' },
    { title: 'Test before launch', detail: 'Run the examples, let people judge the results and compare with a simple solution without AI.' },
    { title: 'Design for mistakes', detail: 'Show uncertainty, make correction easy and offer a way to reach a person. Tell customers when AI is involved.' },
    { title: 'Launch in small steps', detail: 'Start with a few customers behind a switch. Watch quality, complaints and cost each week.' },
    { title: 'Write the daily work policy', detail: 'State which tools and data are fine, which need care and which are forbidden. Let engineering, legal and product write it together.' },
    { title: 'Repeat the tests', detail: 'Run the same examples whenever the model, prompt or data changes, and add each new failure to the collection.' },
  ],
  referenceTables: [
    {
      title: 'AI by role',
      caption: 'Where AI may speed up product work, and where human judgement is essential',
      columns: ['Role', 'Try AI for', 'Keep for yourself'],
      rows: [
        ['Product manager', 'Grouping feedback, or a first draft of a brief', 'Talking with customers, and deciding what not to build'],
        ['Designer', 'Many rough variations in little time', 'Taste, accessibility and tests with real people'],
        ['Engineer', 'Prototypes, routine code, and a first look at a change', 'Architecture, security and the final review'],
        ['Data analyst', 'Draft queries and descriptions', 'Checking definitions, and saying when evidence is weak'],
        ['Support agent', 'Suggested replies and similar cases', 'Empathy, exceptions and refunds'],
        ['Executive', 'Summaries of long documents', 'Direct contact with customers and teams'],
      ],
    },
    {
      title: 'Effect on team size and skills',
      caption: 'Our opinion on how product teams may change. Watch your own results before you act',
      columns: ['Question', 'What we would try', 'Warning sign'],
      rows: [
        ['Can teams be smaller?', 'Let one team work with fewer people for a quarter, by choice', 'On-call duty and holidays can no longer be covered'],
        ['Do we need more teams?', 'Add one only if there is a customer problem worth owning', 'Coordination grows faster than results'],
        ['Which skills matter more?', 'Customer research, judgement, system design and evaluation of results', 'Nobody can explain how a feature works'],
        ['What happens to roles?', 'Let designers and product managers build prototypes', 'Prototypes reach customers without review'],
        ['Whom do we hire?', 'People who learn quickly and ask good questions, at every level of experience', 'Only senior people are hired'],
      ],
    },
  ],
  inputs: [
    'Customer problems ranked by value',
    'Real examples for testing, with consent for their use',
    'Costs and terms of the candidate models',
    'Privacy commitments and legal duties in each market',
  ],
  outputs: [
    'AI features with an owner and a test collection',
    'Shared access to models, with cost and safety limits',
    'Policy for daily work, reviewed every quarter',
    'Clear information for customers about AI use',
    'Decision on how to use the time that AI frees',
  ],
  owner: {
    accountable: 'Chief Product Officer for AI in the product, and Chief Technology Officer for AI in daily work',
    supportedBy: ['Platform group', 'Privacy lead', 'Data lead', 'Product managers'],
    note: 'For each feature, the product manager owns the definition of good enough, and the engineering lead owns the tests.',
  },
  templateIds: ['ai-use-case-sheet'],
  example: {
    illustrative: true,
    title: 'The recipe that nearly launched',
    context: 'A meal planning app wants AI to create recipes from whatever is in the fridge. The demonstration delights everyone.',
    body: [
      'The team collects 200 real fridge lists, including those of people with allergies. The recipes are pleasant, but in several cases a forbidden ingredient appears under another name.',
      'They change the design. AI now suggests combinations only from checked recipes, and a separate fixed rule removes allergens. The result is less spectacular and much safer.',
      'Customers use it on busy evenings. The 200 lists have become a permanent test, and a later model change is stopped because three of them fail.',
    ],
  },
  antiPatterns: [
    { name: 'AI on the label', signal: 'The roadmap contains "add AI" without a customer problem.', response: 'Return the item to discovery, and ask which problem it should solve and for whom.' },
    { name: 'It worked in the demo', signal: 'The decision to launch rests on five cheerful examples.', response: 'Test with a larger and nastier collection, chosen by someone who did not build the feature.' },
    { name: 'More code, same value', signal: 'Teams merge many more changes, and customer behaviour is unchanged.', response: 'Invest the time that was gained in discovery and in simplifying the product.' },
    { name: 'A chatbot instead of help', signal: 'Customers cannot find a way past the bot to a person.', response: 'Offer a visible exit to a human, and study why people take it.' },
  ],
  measures: [
    { name: 'Quality on the test collection', definition: 'Share of real examples for which the result is acceptable, judged by agreed rules.', readingIt: 'Look at failures one by one. A good total can hide unacceptable errors.' },
    { name: 'Help accepted by customers', definition: 'How often customers keep, change or reject what the AI feature offers.', readingIt: 'Frequent changes may show interest or weakness. Watch a few sessions to find out.' },
    { name: 'Cost for each useful result', definition: 'Spending on models divided by the results that customers actually used.', readingIt: 'Compare it with the value of the feature, and set a limit that triggers a review.' },
  ],
  regulatedNote:
    'In the European Union, the AI Act sorts systems by risk. Some practices are banned, chatbots must say that they are machines, and rules for listed high-risk uses apply from 2 December 2027. Classify each feature with counsel before launch.',
  sourceIds: ['eu-ai-act', 'nist-ai-rmf', 'dora-ai-stance'],
} satisfies ComponentContent
