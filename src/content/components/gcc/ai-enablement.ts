import type { ComponentContent } from '@/schema'

export default {
  componentId: 'ai-enablement',
  orgId: 'gcc',
  execSummary: [
    'Some of the routine work that built the early centres is exactly what AI does well. A centre can wait for that work to shrink, or lead the change.',
    'We recommend applying one group AI policy at every site, and giving the centre a mandate to lead a few uses for the whole company, from idea to safe operation.',
    'Speak honestly with people about their work. Rumours travel between sites faster than any strategy.',
  ],
  purpose:
    'Use AI safely across sites under one policy, build expertise at the centre that the parent company needs, and guide people whose tasks will change.',
  designQuestions: [
    { question: 'Which tasks at the centre will change first, and who does them today?', whyItMatters: 'Those people deserve early and specific information, and a realistic path to new work.' },
    { question: 'Do both sites have the same AI tools on the same day?', whyItMatters: 'A delay at the centre widens any gap in speed and sends a message about status.' },
    { question: 'Which problem of the parent company could the centre solve for everyone?', whyItMatters: 'Leading one valuable use builds more reputation than twenty small demonstrations.' },
    { question: 'May the data for this use be processed in this country and by this supplier?', whyItMatters: 'Rules on location apply to AI services as well as to people.' },
    { question: 'Who answers when an AI result harms a customer in another country?', whyItMatters: 'Responsibility must be settled before launch and cannot be left between two sites.' },
    { question: 'Which roles will the centre need in two years, and how many people in each?', whyItMatters: 'A plan based on headcount will look wrong as AI changes the work. Plan capabilities, and let numbers follow.' },
  ],
  options: [
    {
      name: 'Follow the group',
      description: 'Headquarters selects uses and tools. The centre applies them after the rollout.',
      pros: ['Consistent and well controlled.', 'Little effort for the centre.'],
      cons: ['The centre is a late user and learns little.', 'Uses may not fit its daily work.'],
      bestWhen: 'The group is still writing its policy.',
    },
    {
      name: 'AI laboratory at the centre',
      description: 'A specialist team at the centre explores technology and builds prototypes for business units.',
      pros: ['Attracts talent and attention.', 'Freedom to explore new ideas quickly.'],
      cons: ['Prototypes often find no owner.', 'Separated from squads and real users.'],
      bestWhen: 'A clear route from prototype to an owning squad exists.',
    },
    {
      name: 'Lead selected uses',
      description: 'Squads at the centre own a few AI uses for the entire group, under the common policy, and support other sites.',
      pros: ['Builds true ownership and deep skill.', 'Results can be seen by business units.'],
      cons: ['Needs domain experts from headquarters.', 'Failures are visible as well.'],
      bestWhen: 'The centre already owns related slices and has data skills.',
    },
  ],
  recommendedDefault: {
    choice: 'One group policy with equal access to tools, and two or three AI uses that squads at the centre own for the whole company.',
    why: 'Equal rules avoid confusion, and real ownership turns a threat to routine work into a reason for the centre to grow in responsibility.',
    changeIf: [
      'There is no group policy: offer to draft one with headquarters, and allow only low-risk uses until it is agreed.',
      'Data cannot leave the home country: lead design and testing from the centre, while the system runs at home.',
      'The centre has few data skills: begin with support for engineers, and grow specialists from within.',
    ],
  },
  steps: [
    { title: 'Map how tasks will change', detail: 'With each tribe, sort common tasks into those AI could support, those it could mostly do and those that need people. Avoid naming individuals.' },
    { title: 'Speak with people early', detail: 'Explain what is known and unknown. Offer training and roles before changes take place.' },
    { title: 'Level the access', detail: 'Compare tools, licences and training at each site, and close the gaps on a fixed date.' },
    { title: 'Select the uses to lead', detail: 'Choose problems that a business unit cares about, with available data and a sponsor. Two are enough.' },
    { title: 'Assess and test each use', detail: 'Describe purpose, data, possible harm and tests. The functions of the NIST framework (govern, map, measure, manage) offer a helpful structure.' },
    { title: 'Assign human control', detail: 'Decide who can question, correct or stop the system, at which site and during which hours.' },
    { title: 'Run it as a product', detail: 'Watch results over time, listen to users in all countries and improve or retire the use.' },
  ],
  referenceTables: [
    {
      title: 'AI by role',
      caption: 'Where AI may support people at the centre, and what remains their own responsibility',
      columns: ['Role', 'Useful support', 'Stays with the person'],
      rows: [
        ['Head of the GCC', 'Overview of changes in skills and demand', 'Honest conversation about the future of roles'],
        ['Product Owner at the centre', 'Summaries of feedback from several countries and languages', 'Choice of priorities, and contact with business units'],
        ['Tribe lead', 'Early signs of blocked dependencies', 'Agreement between people at two sites'],
        ['Squad engineer', 'Help with unfamiliar code, tests and incident notes', 'Approval of each change, and on-call decisions'],
        ['Support specialist', 'Suggested answers from the knowledge base', 'Unusual cases, and care for upset users'],
        ['Compliance lead', 'First comparison of rules in different countries', 'Interpretation, and advice to the business'],
      ],
    },
    {
      title: 'Effect on team size and skills',
      caption: 'Our opinion on what may change at a centre. Discuss it with HR and staff representatives before you plan',
      columns: ['Group', 'Possible change', 'Path to offer'],
      rows: [
        ['Large support teams', 'Fewer routine cases, and more unusual ones', 'Service improvement, knowledge management and quality of AI answers'],
        ['Test teams', 'Less manual repetition', 'Test design, data and checks of AI features inside squads'],
        ['Squads', 'May need fewer people for the same slice, or may own a larger slice', 'Prefer the larger slice, once the squad is stable'],
        ['Team managers', 'Fewer people in each team, and more specialists', 'Product ownership, coaching or expert roles'],
        ['New roles', 'AI product owner, data steward and reviewer with subject knowledge', 'Open them to people at the centre first'],
      ],
    },
  ],
  inputs: [
    'Group AI policy and list of approved tools',
    'Overview of tasks by tribe',
    'Rules on data location and suppliers',
    'Problems that business units want solved',
  ],
  outputs: [
    'Two or three AI uses owned by squads at the centre',
    'Equal access to tools across sites',
    'Learning and role plan for affected groups',
    'Record of tests, risks and human control for each use',
    'Capability plan that shows how roles and team sizes may change',
  ],
  owner: {
    accountable: 'Group executive responsible for AI policy',
    supportedBy: ['Head of the GCC', 'AI product owners at the centre', 'Data protection officer', 'HR leads', 'Group security'],
    note: 'For each use led from the centre, its Product Owner is accountable for results, and the group executive for the policy.',
  },
  templateIds: ['ai-use-case-sheet'],
  example: {
    illustrative: true,
    title: 'From reading claims to improving them',
    context: 'Forty people at the centre of a luggage maker read warranty claims and sort them. A new AI service could do the first sorting.',
    body: [
      'The Head of the GCC tells the team before the pilot begins. No one is asked to train a replacement in silence. Volunteers join the project as testers and subject experts.',
      'The squad finds that the system confuses two types of damage in photographs from humid countries. People keep the final decision for every rejected claim.',
      'A year later the group sorts claims more quickly, and part of the team now analyses why products fail. The factory uses their findings, a task that nobody had time for in the past.',
    ],
  },
  antiPatterns: [
    { name: 'Demonstration day', signal: 'The centre shows many impressive prototypes each quarter, and none is in use.', response: 'Finish one. Require an owning squad and a business sponsor before the next prototype.' },
    { name: 'Silence about jobs', signal: 'Leaders avoid the question, and people read the answer into every announcement.', response: 'Say what is known, when more will be decided and which support is certain.' },
    { name: 'Late access for the centre', signal: 'Headquarters has used the assistant for half a year, and the centre is still in the queue.', response: 'Treat equal access as a condition for any comparison of speed.' },
    { name: 'Human review in name only', signal: 'One person confirms hundreds of AI decisions an hour.', response: 'Reduce the number, sample with care and give reviewers the right to stop the system.' },
  ],
  measures: [
    { name: 'AI uses in real operation', definition: 'Uses led by the centre that a business unit relies on in its daily work.', readingIt: 'Count only those with an owner and regular tests. Prototypes do not count.' },
    { name: 'People moved to new work', definition: 'People from affected tasks who have started a role or skill path that they chose.', readingIt: 'Follow up after half a year. A course without a new task is not a move.' },
    { name: 'Corrections by people', definition: 'Cases in which a person changed an AI result, by country and type.', readingIt: 'Differences between countries can reveal weak data or unfair results.' },
  ],
  regulatedNote:
    'Obligations follow the place where a system is used, not only where it is built. For users in the European Union, check the AI Act with counsel: people must be told when they talk to a chatbot, and stricter duties for listed high-risk uses start on 2 December 2027.',
  sourceIds: ['nist-ai-rmf', 'eu-ai-act', 'dora-ai-stance'],
} satisfies ComponentContent
