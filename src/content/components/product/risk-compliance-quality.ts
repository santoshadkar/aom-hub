import type { ComponentContent } from '@/schema'

export default {
  componentId: 'risk-compliance-quality',
  orgId: 'product',
  execSummary: [
    'Young product companies treat compliance as something for later, until a large customer sends a security questionnaire and a release stops for a month.',
    'We recommend designing privacy, security and accessibility into normal product work, and keeping heavier control for the few parts where a failure would truly hurt people.',
    'Treating every change as dangerous is as risky as treating none that way, since attention is limited.',
  ],
  purpose:
    'Earn and keep customer trust while releasing often, by putting suitable safeguards in each team\'s work and concentrating extra care on the most sensitive parts of the product.',
  designQuestions: [
    { question: 'Which failure would make customers leave for good?', whyItMatters: 'The answer shows where extra care pays off, and where a quick repair is enough.' },
    { question: 'What personal data could we stop collecting today?', whyItMatters: 'Data that does not exist cannot leak, and needs no protection.' },
    { question: 'Which promises do our terms, website and sales team make?', whyItMatters: 'Claims about security or availability become obligations as soon as a customer relies on them.' },
    { question: 'Who thinks about misuse of a new feature?', whyItMatters: 'Teams naturally imagine friendly users. Somebody has to imagine the others.' },
    { question: 'Can people with disabilities use the main journeys?', whyItMatters: 'Exclusion harms customers and is unlawful in many markets.' },
    { question: 'How long could customers manage without us, and what would we lose for ever?', whyItMatters: 'The answers decide how much to invest in business continuity, and where to begin.' },
  ],
  options: [
    {
      name: 'Deal with it when asked',
      description: 'Teams focus on growth and respond to requirements when a customer or authority raises them.',
      pros: ['Lowest effort at the very beginning.', 'Avoids rules for problems that may never occur.'],
      cons: ['Repairs in design are costly afterwards.', 'Large sales stall on unanswered questions.'],
      bestWhen: 'Only for a short experiment without personal data.',
    },
    {
      name: 'Specialist gate before release',
      description: 'Security, legal or quality staff review each significant feature before launch.',
      pros: ['Brings expert eyes to risky work.', 'Clear moment for a decision.'],
      cons: ['Concerns arrive when the design is finished.', 'Small teams of experts become a queue.'],
      bestWhen: 'A feature touches money, health, children or identity.',
    },
    {
      name: 'Safeguards by level of risk',
      description: 'Teams classify work by possible harm. Ordinary work follows automatic checks, and sensitive work gets expert help from the first sketch.',
      pros: ['Places effort where it matters.', 'Teams learn to recognise risk themselves.'],
      cons: ['Classification can be wrong or too optimistic.', 'Needs some training and regular samples.'],
      bestWhen: 'The company releases often and handles different kinds of data.',
    },
  ],
  recommendedDefault: {
    choice: 'Safeguards by level of risk, with a few questions at the start of each piece of work and automatic checks for everything.',
    why: 'It keeps ordinary changes fast and gives experts time for difficult ones. Asking early costs minutes, while redesign after launch costs weeks.',
    changeIf: [
      'The whole product is sensitive, as in medical devices: follow the strict path for all of it, with specialist advice.',
      'Large customers ask for a certificate: treat certification as a product bet with an owner and a goal.',
      'You have no security specialist: buy regular outside reviews, and train one engineer in each team.',
    ],
  },
  steps: [
    { title: 'List the harms', detail: 'With support, legal and engineering, describe what could go wrong for customers and how serious it would be.' },
    { title: 'Define three levels', detail: 'For example: ordinary, careful and critical. Give two examples of each from your own product.' },
    { title: 'Ask early', detail: 'Add four questions to discovery: which data, who could be harmed, how could it be misused, and who might be excluded?' },
    { title: 'Automate the basics', detail: 'Check dependencies, secrets, access rules and accessibility on each change.' },
    { title: 'Plan for the bad day', detail: 'For the main customer journeys, agree how long an outage and how much lost data you could accept. Test the recovery, and do not trust an untested backup.' },
    { title: 'Keep a customer trust pack', detail: 'Maintain answers to common security and privacy questions, reviewed each quarter.' },
    { title: 'Learn from incidents', detail: 'Write an open account of each serious incident, and change a check or design rule as a result.' },
  ],
  referenceTables: [
    {
      title: 'Three levels of care',
      caption: 'A recommended way to match safeguards with possible harm',
      columns: ['Level', 'Typical change', 'What is needed'],
      rows: [
        ['Ordinary', 'Text, layout or a small improvement', 'Automated checks and a review by a colleague'],
        ['Careful', 'New personal data, or sharing between customers', 'Privacy questions answered, and a launch to a few customers first'],
        ['Critical', 'Payment, identity, health information or features for children', 'Expert help from the first sketch, a misuse session and a tested way back'],
        ['Emergency repair', 'An urgent fix for a live problem', 'The same path at high speed, with a review on the following day'],
      ],
    },
    {
      title: 'Keeping the product running',
      caption: 'Recommended preparation for business continuity in a product company',
      columns: ['What could happen', 'Prepare', 'Practise'],
      rows: [
        ['A release breaks a main journey', 'A switch or a quick way back for each change', 'Use it on an ordinary day'],
        ['Data is lost or damaged', 'Backups kept apart from the live system', 'Restore one into a test system every quarter'],
        ['A cloud region or supplier fails', 'A reduced service that covers the main journeys', 'Switch to it once a year'],
        ['Key people are away', 'Two people for each critical task, and short instructions', 'Let the second person do it'],
        ['A security incident', 'Contacts, customer messages and legal duties ready in advance', 'Play it through with support, legal and engineering'],
      ],
    },
  ],
  inputs: [
    'Data map showing what is collected and why',
    'Questions from customers\' security teams',
    'Past incidents, complaints and near misses',
    'Laws in the markets that you serve',
  ],
  outputs: [
    'Levels of care, with examples from the product',
    'Early questions included in discovery work',
    'Customer trust pack with an owner',
    'Register of accepted risks with review dates',
    'Continuity plan for the main journeys, with the date of the last test',
  ],
  owner: {
    accountable: 'Chief Technology Officer',
    supportedBy: ['Security lead', 'Privacy lead', 'Product managers', 'Customer support lead'],
    note: 'Each team is responsible for its own features. The security and privacy leads coach, sample and can stop a critical launch.',
  },
  templateIds: ['risk-register'],
  example: {
    illustrative: true,
    title: 'The sharing button',
    context: 'A family photo album app plans a button for sharing albums by link. The team sees it as a small change.',
    body: [
      'The early questions raise a concern: a link could be passed on, and albums contain pictures of children. The change moves to the critical level.',
      'In an hour with the privacy lead, the team designs links that expire and a clear list of people who opened them. This takes three extra days.',
      'At launch, support receives questions about finding the button, and none about strangers. A school later chooses the app after reading the trust pack.',
    ],
  },
  antiPatterns: [
    { name: 'Compliance sprint', signal: 'All work stops for a month before a customer audit.', response: 'Move each repeated task into an automatic check or a small monthly routine.' },
    { name: 'Everything is critical', signal: 'A spelling correction needs the same approval as a new payment method.', response: 'Remove controls from ordinary work, and use the time for critical features.' },
    { name: 'Legal as the messenger', signal: 'Teams hear about a legal problem from the lawyer on the day before launch.', response: 'Invite the lawyer to discovery for sensitive topics, for half an hour.' },
    { name: 'Promises by the website', signal: 'Marketing text claims a level of security that engineering has never heard of.', response: 'Let the security lead review every public claim, and keep them in the trust pack.' },
  ],
  measures: [
    { name: 'Risk questions asked early', definition: 'Significant pieces of work in which the four questions were answered during discovery.', readingIt: 'Sample ten items. Look at the quality of the answers and not only at their existence.' },
    { name: 'Time to repair serious weaknesses', definition: 'Days from finding a serious security weakness to its repair in the live product.', readingIt: 'Agree what counts as serious in advance. Look at the slowest case each quarter.' },
    { name: 'Accessible main journeys', definition: 'Main customer journeys that people can complete with a keyboard and with a screen reader.', readingIt: 'Test with real users who rely on these tools. Automatic checks find only part of the problems.' },
  ],
  regulatedNote:
    'Payment, health, education and children\'s products carry additional duties in many countries. Obtain advice for each market before you launch there.',
  sourceIds: ['dora-change-approval'],
} satisfies ComponentContent
