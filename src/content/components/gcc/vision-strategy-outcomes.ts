import type { ComponentContent } from '@/schema'

export default {
  componentId: 'vision-strategy-outcomes',
  orgId: 'gcc',
  execSummary: [
    'Most centres are opened to add capacity at a lower cost. If that stays the only reason, a cheaper location will always be a threat.',
    'We recommend a vision agreed by both sites that says which capabilities the centre will own, by which stage, and what evidence will show that it is ready.',
    'Leaders at headquarters must sign it too. A vision written only at the centre is a wish, not a strategy.',
  ],
  purpose:
    'Agree with the parent company what the centre is for beyond saving money, how it will mature from delivering tasks to owning capabilities, and how both sites will recognise progress.',
  designQuestions: [
    { question: 'Why did the parent company open this centre, and is that reason still true?', whyItMatters: 'Sponsors change. The original reason may no longer match what present leaders expect.' },
    { question: 'Which stage of maturity is the centre really at today?', whyItMatters: 'Claiming a later stage than the evidence supports weakens trust and invites closer control.' },
    { question: 'What could the centre become better at than any other site in the group?', whyItMatters: 'A distinct strength gives the parent company a positive reason to send important work.' },
    { question: 'What does headquarters fear losing if the centre grows in responsibility?', whyItMatters: 'Unspoken worries about jobs, control or quality will slow every later step.' },
    { question: 'How do the centre\'s goals appear in the plans of the business units it serves?', whyItMatters: 'If business units do not carry the goal, the centre must ask for attention again each quarter.' },
    { question: 'Which principles will guide both sites when a case is not covered by any rule?', whyItMatters: 'Two sites cannot agree on every case in advance. Shared principles let each one act without asking.' },
  ],
  options: [
    {
      name: 'Delivery stage: reliable capacity',
      description: 'The vision is to deliver assigned work with steady quality, build a stable workforce and earn trust.',
      pros: ['Realistic for a young centre and simple to explain.', 'Creates the record of delivery that later stages depend on.'],
      cons: ['Keeps the centre exposed to comparisons of cost per head.', 'Ambitious people may leave if no next stage is visible.'],
      bestWhen: 'The centre is in its early years or is recovering from a period of poor delivery.',
    },
    {
      name: 'Ownership stage: end-to-end capability',
      description: 'The vision is to own complete services or products for the group, including decisions about priorities and live operation.',
      pros: ['Moves the conversation from cost to contribution.', 'Offers local leaders roles with real scope.'],
      cons: ['Requires headquarters to move authority, not only work.', 'Skill gaps in product and architecture become visible.'],
      bestWhen: 'Delivery is trusted and at least one senior sponsor will transfer decisions.',
    },
    {
      name: 'Influence stage: source of new value',
      description: 'The vision is to propose and lead new ideas for the whole group, and to host some global leadership roles.',
      pros: ['Makes the centre part of the company\'s strategy, not only its delivery.', 'Attracts experienced leaders who want global responsibility.'],
      cons: ['Can sound hollow if basic ownership is not yet in place.', 'Competes with established innovation groups at headquarters.'],
      bestWhen: 'The centre already owns several capabilities, and business units ask for its advice.',
    },
  ],
  recommendedDefault: {
    choice: 'Aim for the ownership stage, with a written path from today\'s stage, and choose two or three capabilities to own first.',
    why: 'Ownership is the point at which the centre\'s value stops depending on salary differences. Naming a few capabilities keeps the ambition specific enough for headquarters to support or challenge.',
    changeIf: [
      'Delivery quality is still disputed: commit to the delivery stage and set the evidence needed to move on.',
      'The sponsoring executive is about to change: delay the public launch and secure the successor\'s support.',
      'The centre already owns several global services: put more weight on the influence stage.',
    ],
  },
  steps: [
    { title: 'Recover the original business case', detail: 'Find the paper that approved the centre. Compare its promises with what happened and with what sponsors expect now.' },
    { title: 'Assess the present stage honestly', detail: 'Use evidence such as decisions made locally, services owned and roles held. Ask headquarters to assess it separately, then compare.' },
    { title: 'Interview the business units', detail: 'Ask each one what it values, what frustrates it and what it would trust the centre to own.' },
    { title: 'Choose the capabilities to own', detail: 'Pick a small number where the group has a need, the centre has depth and a sponsor is willing.' },
    { title: 'Write the joint vision', detail: 'State the target stage, the chosen capabilities, the benefits for each site and what will not move.' },
    { title: 'Agree a few guiding principles', detail: 'Choose four or five principles together. Test each one on a real conflict from the last year, and keep only those that would have settled it.' },
    { title: 'Connect the objectives', detail: 'Give each capability an objective shared with its business unit, with key results that both sites can see.' },
    { title: 'Launch it at both sites', detail: 'Have the sponsor and the head of the centre present it together, including the open concerns and how they will be handled.' },
  ],
  referenceTables: [
    {
      title: 'Guiding principles',
      caption: 'Examples to discuss at both sites. A principle is useful only if it sometimes hurts',
      columns: ['Principle', 'It means', 'It rules out'],
      rows: [
        ['Authority moves with the work', 'A squad that receives a slice also receives its decisions', 'Moving tasks and keeping the approvals'],
        ['One team, two sites', 'Goals, tools and information are the same everywhere', 'News that reaches one site days earlier'],
        ['Close to the customer', 'Every squad knows the people who use its work', 'Requests that arrive only through a relay'],
        ['Finish a transfer before the next', 'Few slices move at any time', 'Announcing ten transfers to show progress'],
        ['Grow scope before headcount', 'Hiring follows a named capability', 'Positions without a purpose'],
      ],
    },
  ],
  inputs: [
    'Original business case for the centre and later commitments',
    'Parent company strategy and the goals of each business unit',
    'List of current services, with who decides on each one',
    'Themes from staff surveys and exit conversations at the centre',
  ],
  outputs: [
    'Joint vision statement signed by leaders at both sites',
    'Maturity stage assessment with evidence and a target stage',
    'Shared objectives for each capability the centre will own',
    'Record of headquarters concerns with agreed responses',
    'Guiding principles agreed by both sites, each with an example',
  ],
  owner: {
    accountable: 'Sponsoring executive at headquarters',
    supportedBy: ['Head of the GCC', 'Business unit leaders', 'Group strategy', 'HR leaders at both sites'],
    note: 'We place accountability at headquarters on purpose, because only that role can release scope. The head of the centre drives the work and drafts the vision.',
  },
  templateIds: ['aom-canvas', 'okr-sheet', 'hq-gcc-partnership-charter'],
  example: {
    illustrative: true,
    title: 'An engineering group rethinks its analytics centre',
    context: 'A machinery maker opened a centre to produce reports for its plants. After five years, a new finance chief asks why the reports are not made elsewhere for less.',
    body: [
      'Both sites assess the centre. Headquarters places it at the delivery stage. The centre believes that it already owns more. The gap itself becomes the first useful discussion.',
      'They choose one capability to own: predicting when plant equipment needs service. The plants need it, and the centre has the data skills.',
      'The shared objective is "Plants plan maintenance before a failure". A plant director at headquarters and an analytics lead at the centre report on it together.',
    ],
  },
  antiPatterns: [
    { name: 'Innovation hub by announcement', signal: 'A new name and a redesigned office appear, while every decision is still made abroad.', response: 'Announce a stage only when the authority that belongs to it has moved.' },
    { name: 'Two versions of the vision', signal: 'Local presentations speak of ownership. Headquarters slides still speak of savings.', response: 'Use one document at both sites, and correct differences in the next joint review.' },
    { name: 'Growth measured in seats', signal: 'Leaders celebrate headcount milestones and cannot name a result the centre changed.', response: 'Report capabilities owned and results achieved before any number of people.' },
    { name: 'Everything is a priority capability', signal: 'The centre claims expertise in ten areas, and no business unit can remember one.', response: 'Choose two or three and move the others to a list for later.' },
  ],
  measures: [
    { name: 'Stage evidence met', definition: 'How many of the agreed signs for the target maturity stage are in place, judged by both sites.', readingIt: 'A gap between the two judgements is as informative as the result. Discuss it first.' },
    { name: 'Shared objectives with business units', definition: 'Objectives that appear in the plan of a business unit as well as in the plan of the centre.', readingIt: 'If they appear only in the centre\'s plan, sponsorship is weaker than it looks.' },
    { name: 'Value acknowledged by the parent', definition: 'Results that a business unit credits to the centre in its own reporting.', readingIt: 'Ask the unit to describe the value in its own terms and avoid adding up unlike benefits.' },
  ],
  sourceIds: ['okr-what-matters'],
} satisfies ComponentContent
