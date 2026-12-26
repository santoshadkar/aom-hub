import type { ComponentContent } from '@/schema'

export default {
  componentId: 'people-capability',
  orgId: 'service',
  execSummary: [
    'In a service firm, people are the product. Yet many firms reward the individual for billed hours and hope that teamwork and learning will happen anyway.',
    'We recommend careers that recognise pod results and growth in others, a skills matrix used for planning, and learning time that is included in contract prices.',
    'Competency pools give people a professional home that lasts longer than any client.',
  ],
  purpose:
    'Help people to grow, stay and work well in stable pods while clients and contracts change, and make sure that what the firm rewards matches what it asks of its teams.',
  designQuestions: [
    { question: 'Can someone be promoted here for making a pod better?', whyItMatters: 'If only personal billing and client praise count, helping colleagues is a cost to one\'s career.' },
    { question: 'Who knows how a person is doing when the client sees more of them than we do?', whyItMatters: 'Managers far from the work rely on hearsay, and quiet contributors are overlooked.' },
    { question: 'When do billable people learn?', whyItMatters: 'If the honest answer is "in the evening", skills will age and the best people will leave.' },
    { question: 'Which skills will clients need from us in two years?', whyItMatters: 'Hiring only for current contracts leaves the firm selling yesterday\'s skills.' },
    { question: 'What happens to someone between two contracts?', whyItMatters: 'If the bench feels like failure, people will cling to poor assignments or resign.' },
  ],
  options: [
    {
      name: 'Career by billing and grade',
      description: 'Progress depends on utilisation, certificates and years in a grade.',
      pros: ['Easy to calculate and to explain.', 'Matches rate cards used with clients.'],
      cons: ['Works against teamwork, coaching and learning.', 'Pushes specialists into management to earn more.'],
      bestWhen: 'Rarely suitable alone. Some elements may remain while contracts use rate cards.',
    },
    {
      name: 'Competency-led growth',
      description: 'Competency leads develop people against a clear skills matrix, using feedback from pods and clients.',
      pros: ['Gives a stable home and a fair view of skill.', 'Allows expert careers beside management.'],
      cons: ['Competency leads need time for people work.', 'Feedback from clients has to be handled with care.'],
      bestWhen: 'Pods are stable and disciplines are large enough for a dedicated lead.',
    },
    {
      name: 'Pod-based growth',
      description: 'The pod gives feedback and part of any reward depends on what the pod achieved.',
      pros: ['Strengthens shared responsibility.', 'Feedback comes from those who see the work.'],
      cons: ['Results depend partly on the client.', 'Individual effort may seem to disappear.'],
      bestWhen: 'Pods stay together for a long time and can influence their results.',
    },
  ],
  recommendedDefault: {
    choice: 'Competency-led growth with regular feedback from the pod, a modest shared reward for pod and account results, and learning time built into every price.',
    why: 'It separates the person\'s long-term growth from the current contract, and it values contribution to the team. Funding learning openly shows that it is part of the service.',
    changeIf: [
      'The firm has fewer than about 30 people: skip formal pools, and give each person a mentor and a clear growth talk every quarter.',
      'Clients select individuals by grade: keep the grades for the rate card, and separate them from internal growth.',
      'A pod works with one client for years: plan a voluntary change of account, to widen experience.',
    ],
  },
  steps: [
    { title: 'Compare words with rewards', detail: 'List the last ten promotions and bonuses. Ask what a new colleague would conclude from them.' },
    { title: 'Build a simple skills matrix', detail: 'Cover technical, client-facing and coaching skills on a few described levels. Let people assess themselves, then discuss it with them.' },
    { title: 'Define two career paths', detail: 'Describe growth as an expert and as a leader, with equal standing. Include help given to others at each step.' },
    { title: 'Collect feedback fairly', detail: 'Ask pod members and the client for two or three observations each quarter, and share them with the person promptly.' },
    { title: 'Fund learning', detail: 'Agree a regular amount of learning time in every contract model, and protect it in the pod\'s plan.' },
    { title: 'Turn the bench into a benefit', detail: 'Prepare short projects, shadowing and training, so that time between contracts adds skill.' },
    { title: 'Start communities of practice', detail: 'Let volunteers from different accounts meet monthly to solve a real problem, without sharing client secrets.' },
  ],
  inputs: [
    'Current grades, reward rules and recent promotions',
    'Skills in demand from clients and in the pipeline',
    'Exit conversations and staff survey themes',
    'Rate cards and contract terms about staffing',
  ],
  outputs: [
    'Skills matrix used for growth and for hiring',
    'Expert and leadership career paths of equal standing',
    'Feedback routine that includes pod and client',
    'Learning budget visible in the price of each contract',
  ],
  owner: {
    accountable: 'Head of People',
    supportedBy: ['Competency leads', 'Head of Delivery', 'Finance lead', 'Account leads'],
    note: 'Finance has to be involved from the beginning, because rewards and learning time affect both price and margin.',
  },
  templateIds: ['skills-matrix'],
  example: {
    illustrative: true,
    title: 'Promoted for helping',
    context: 'A firm with 120 consultants promotes those with the highest utilisation. Pods complain that experienced people will not take time to teach.',
    body: [
      'The firm rewrites its criteria. The step to senior expert now needs evidence that two colleagues can do something new because of you.',
      'Each contract price includes half a day of learning every two weeks. One client objects, sees the plan for the sessions and asks to send two of its own people.',
      'A year later, the first person promoted for coaching presents a story at the all-staff meeting. Two pods can now cover test automation without the specialist.',
    ],
  },
  antiPatterns: [
    { name: 'Resource language', signal: 'Plans speak of "resources" and "heads" that can be swapped at a week\'s notice.', response: 'Speak of people and pods, and show the time lost each time someone is replaced.' },
    { name: 'Certificate collecting', signal: 'Badges increase in number, yet nobody works differently.', response: 'Ask for one change in practice after each course, and support it in the pod.' },
    { name: 'The forgotten consultant', signal: 'Someone has been at the client\'s office for two years and no longer knows their manager.', response: 'Set a monthly talk with the competency lead, and invite the person to a community of practice.' },
    { name: 'Hero bonuses', signal: 'Rewards go to those who rescued a project at the weekend.', response: 'Ask why a rescue was needed, and also recognise the pods whose work ran calmly.' },
  ],
  measures: [
    { name: 'Learning time used', definition: 'Share of planned learning time that people were able to take.', readingIt: 'If it is regularly lost, look at which contracts or managers cancel it, and why.' },
    { name: 'Skills held by one person', definition: 'Critical skills in each account that only a single person can cover.', readingIt: 'Use it to plan pairing. It describes a risk in the system, not a fault in the person.' },
    { name: 'Reasons for leaving', definition: 'Main themes given by people who resign, collected by someone they trust.', readingIt: 'Look for growth, workload and appreciation. Share the themes without names.' },
  ],
  sourceIds: [],
} satisfies ComponentContent
