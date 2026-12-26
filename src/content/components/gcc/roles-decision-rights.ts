import type { ComponentContent } from '@/schema'

export default {
  componentId: 'roles-decision-rights',
  orgId: 'gcc',
  execSummary: [
    'People at a centre commonly have two managers and yet nobody nearby who can say yes. That slows work and frustrates capable staff.',
    'We recommend a decision rights matrix agreed by both sites, with a dated path for moving product decisions to local Product Owners.',
    'Dual reporting can work when one manager sets the work and the other develops the person, and both respect the line between them.',
  ],
  purpose:
    'Settle which decisions are global, which are shared and which are local, so that people at the centre can act during their own working day and know which manager to follow.',
  designQuestions: [
    { question: 'Which decisions truly need headquarters, and which go there only by habit?', whyItMatters: 'Habit accounts for many overnight waits, and removing it costs nothing.' },
    { question: 'What must a local Product Owner show before receiving full authority?', whyItMatters: 'Clear evidence makes the transfer fair and prevents an endless trial period.' },
    { question: 'When local and global managers disagree, whose view decides on what?', whyItMatters: 'Without a rule, the employee has to manage the conflict between two senior people.' },
    { question: 'Which senior global roles could be based at the centre?', whyItMatters: 'If every senior role sits elsewhere, ambitious people must move country or company to progress.' },
    { question: 'Who can decide in an emergency when the other site is asleep?', whyItMatters: 'Incidents do not wait for office hours, and unclear authority makes them last longer.' },
  ],
  options: [
    {
      name: 'Headquarters decides, centre executes',
      description: 'Product Owners and architects sit at headquarters. Local leads coordinate the work.',
      pros: ['Keeps business knowledge and decisions together.', 'Low risk while the centre is learning the domain.'],
      cons: ['Each question may cost a working day.', 'Local leads become messengers and leave for bigger roles.'],
      bestWhen: 'The domain is new to the centre or the product is changing direction.',
    },
    {
      name: 'Paired ownership with a transfer date',
      description: 'A headquarters Product Owner works with a named local successor. Authority passes over in agreed steps.',
      pros: ['Knowledge and authority move together.', 'Both sites can see progress and raise concerns early.'],
      cons: ['Two people share one role for some months.', 'The date slips easily if the headquarters owner has no next role.'],
      bestWhen: 'The centre is ready to own a product and headquarters wants reassurance during the change.',
    },
    {
      name: 'Local ownership within global limits',
      description: 'A Product Owner at the centre decides on priorities and releases. Headquarters sets goals, budget and policy.',
      pros: ['Decisions are made while the team is at work.', 'Creates a real career path for product people at the centre.'],
      cons: ['Needs regular contact with business users abroad.', 'Mistakes are more visible and can be used to argue for a return.'],
      bestWhen: 'The local owner has shown sound judgement and business units already trust them.',
    },
  ],
  recommendedDefault: {
    choice: 'Paired ownership with a transfer date for each chosen product, leading to local ownership within limits that headquarters sets.',
    why: 'A sudden transfer frightens headquarters, and an open-ended proxy arrangement wears out local talent. A dated pair with agreed evidence answers both problems.',
    changeIf: [
      'The product is being replaced or sold: leave ownership where it is and choose another product.',
      'The local owner has already run the product in practice for some time: confirm the authority now and skip the pairing.',
      'Regulation requires a decision maker in the home country: move everything else and define that one approval precisely.',
    ],
  },
  steps: [
    { title: 'Keep a decision diary', detail: 'For three weeks, squads note each decision they waited for, who gave it and how long it took.' },
    { title: 'Sort the decisions', detail: 'Place each type under local, shared or global. Ask for a reason whenever one stays global.' },
    { title: 'Set evidence for each transfer', detail: 'Agree three or four signs of readiness, such as sound decisions in a trial period or good contact with users.' },
    { title: 'Name the pairs', detail: 'For each product, record the present owner, the local successor, the steps, the date and the next role of the present owner.' },
    { title: 'Clarify the two managers', detail: 'Write one page for each role on who sets goals, who gives feedback, who approves leave and who decides on promotion.' },
    { title: 'Define emergency authority', detail: 'Give the person on duty at each site clear powers, and promise a review that looks for learning, not blame.' },
    { title: 'Review every quarter', detail: 'Check transfers against dates at the joint forum. If one slips, record the reason and a new date.' },
  ],
  inputs: [
    'Decision diary from squads at the centre',
    'Global policies that restrict who may approve what',
    'Organisation charts with solid and dotted reporting lines',
    'Career framework and grades used at each site',
  ],
  outputs: [
    'Decision rights matrix: local, shared and global',
    'Transfer plan with pairs, evidence and dates',
    'Dual reporting guide with one page for each role',
    'Emergency authority rules for each site',
  ],
  owner: {
    accountable: 'Head of the GCC',
    supportedBy: ['Sponsoring executive at headquarters', 'Global product heads', 'HR leaders at both sites', 'Squad representatives'],
    note: 'The head of the centre drives this component. The sponsor must approve each transfer, because the authority comes from headquarters.',
  },
  templateIds: ['raci', 'decision-rights-matrix', 'hq-gcc-partnership-charter'],
  example: {
    illustrative: true,
    title: 'Handing over a loyalty product',
    context: 'A grocery group\'s loyalty app is built at the centre, while the Product Owner works at headquarters with only two shared hours a day.',
    body: [
      'The decision diary shows 31 waits in three weeks. Most concern wording, small rule changes and release timing.',
      'These move to a local successor at once. Campaign budgets and partner agreements stay global. Full backlog ownership is planned for the end of the second quarter.',
      'The headquarters owner has already been offered the lead of a new product, so there is no reason to delay. The transfer happens one week late, and both sites record why.',
    ],
  },
  antiPatterns: [
    { name: 'Two managers, two priorities', signal: 'A developer receives a local request and a global request, both marked urgent, on the same morning.', response: 'Let only the squad backlog assign work. Managers may influence it through the Product Owner.' },
    { name: 'Authority on loan', signal: 'Headquarters delegates a decision, then reopens it after each surprising result.', response: 'Agree when a decision may be reopened, and treat other cases as lessons for next time.' },
    { name: 'Copy everyone', signal: 'Routine choices go out by email to twelve people in two countries for comment.', response: 'Name one decider for each type, and inform the others afterwards through a shared log.' },
    { name: 'The successor in waiting', signal: 'The transfer date has moved three times, and the local successor is applying elsewhere.', response: 'Raise it with the sponsor as a retention risk, and settle the open concern within a fixed time.' },
  ],
  measures: [
    { name: 'Decisions made locally', definition: 'Share of logged product decisions taken at the centre without referral to headquarters.', readingIt: 'Follow it for each product. A rise with no increase in reversals is the sign you want.' },
    { name: 'Transfers on date', definition: 'Ownership transfers completed by the date that both sites agreed.', readingIt: 'Repeated delays usually reveal a concern that nobody has voiced. Ask the present owner first.' },
    { name: 'Clarity of dual reporting', definition: 'Answers from staff to one question: "Do you know whose direction to follow, and when?"', readingIt: 'Compare functions, not individual managers. A low score calls for a clearer guide.' },
  ],
  regulatedNote:
    'Some approvals may need a named person in a particular country or an independent function. List these explicitly so that they are not used as a reason to keep all the others.',
  regionalNote: {
    region: 'India',
    note: 'Local titles may carry more seniority than the same title at headquarters. Compare the scope of roles, not their names, when you match Product Owners and leads.',
  },
  sourceIds: ['scrum-guide-2020'],
} satisfies ComponentContent
