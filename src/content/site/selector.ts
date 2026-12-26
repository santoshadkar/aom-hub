import type { SelectorQuestion } from '@/schema'

export const selectorQuestions: SelectorQuestion[] = [
  {
    id: 'org', question: 'What type of organisation are you?',
    help: 'If you are a mix, choose the type that pays for this work.',
    options: [
      { id: 'service', label: 'Service-based: external clients pay for the work' },
      { id: 'gcc', label: 'GCC: we work for other parts of our own company' },
      { id: 'product', label: 'Product-based: we earn from our own products' },
    ],
  },
  {
    id: 'teams', question: 'How many teams need to work together?',
    help: 'Count only teams whose work must fit together, not every team in the company.',
    options: [
      { id: 'one', label: 'One team' },
      { id: 'few', label: '2 to 8 teams' },
      { id: 'several', label: '9 to 20 teams' },
      { id: 'many', label: 'More than 20 teams' },
    ],
  },
  {
    id: 'work', question: 'What kind of work is it?',
    help: 'Think about where most of the time went in the last three months.',
    options: [
      { id: 'product', label: 'One product or system that the teams build together' },
      { id: 'portfolio', label: 'Several separate products, clients or services' },
      { id: 'requests', label: 'Mostly requests, support or operations' },
      { id: 'mixed', label: 'New development and many unplanned requests' },
    ],
  },
  {
    id: 'regulation', question: 'How strongly is the work regulated?',
    help: 'Include rules that a client or parent company passes on to you.',
    options: [
      { id: 'low', label: 'Little: normal privacy and security duties' },
      { id: 'some', label: 'Some: regular audits and evidence' },
      { id: 'high', label: 'Strict: formal approval and full traceability' },
    ],
  },
  {
    id: 'release', question: 'How often can you release to users?',
    help: 'Use what really happens today, not the plan.',
    options: [
      { id: 'daily', label: 'Any day we choose' },
      { id: 'cycle', label: 'Every one to four weeks' },
      { id: 'rare', label: 'Less than once a month' },
    ],
  },
  {
    id: 'involvement', question: 'How often do clients, users or business owners take part?',
    help: 'Count time spent giving feedback or making decisions, not receiving reports.',
    options: [
      { id: 'weekly', label: 'Every week' },
      { id: 'monthly', label: 'Once or twice a month' },
      { id: 'rarely', label: 'Rarely, or only at milestones' },
    ],
  },
]
