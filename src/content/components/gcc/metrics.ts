import type { ComponentContent } from '@/schema'

export default {
  componentId: 'metrics',
  orgId: 'gcc',
  execSummary: [
    'If the parent company sees only cost, headcount and ticket volumes, it will manage the centre as a cost. What is measured shapes the relationship.',
    'We recommend a joint set of measures owned by both sites, covering value, ownership, decision delay, delivery and the health of the workforce.',
    'Measure the partnership as well as the centre. Slow answers from headquarters belong on the same page as defects.',
  ],
  purpose:
    'Move the conversation between the sites from cost and activity to value and ownership, with measures that apply to both and show where the partnership itself needs attention.',
  designQuestions: [
    { question: 'What does headquarters see about the centre today?', whyItMatters: 'Existing dashboards reveal the real expectations, whatever the vision statement says.' },
    { question: 'Which measures apply to both sites equally?', whyItMatters: 'One-sided measurement feels like inspection and hides half of the causes.' },
    { question: 'Who confirms that value was delivered?', whyItMatters: 'Benefits claimed by the centre alone are seldom believed. The receiving unit has to agree.' },
    { question: 'How do we notice early that key people are about to leave?', whyItMatters: 'Losing a few experienced people can set ownership back by a year.' },
    { question: 'Which numbers could be used unfairly against a site?', whyItMatters: 'If people expect that, they will explain the data and stop learning from it.' },
  ],
  options: [
    {
      name: 'Cost and capacity dashboard',
      description: 'Regular reports on spend, positions filled, attrition and work volumes.',
      pros: ['Easily available and useful to finance.', 'Sufficient for the running of the site.'],
      cons: ['Keeps the centre in the role of a cost.', 'Encourages growth in numbers of people.'],
      bestWhen: 'The centre is being set up. Later it should be only one part of the picture.',
    },
    {
      name: 'Joint partnership scorecard',
      description: 'Both sites share a scorecard on value, ownership, decision delay, delivery and people.',
      pros: ['Makes progress towards ownership visible.', 'Treats delays at either site in the same way.'],
      cons: ['Some measures need judgement and discussion.', 'Headquarters must agree to be measured.'],
      bestWhen: 'The sites have a common vision and hold a regular joint review.',
    },
    {
      name: 'Value stream measures only',
      description: 'No measures by site. Each value stream reports customer results and flow from end to end.',
      pros: ['Focuses everyone on the customer.', 'Removes competition between sites.'],
      cons: ['The centre\'s own development becomes hard to see.', 'Site questions such as attrition need another home.'],
      bestWhen: 'Ownership is already spread well across sites and trust is high.',
    },
  ],
  recommendedDefault: {
    choice: 'A joint partnership scorecard of about ten measures, reviewed every quarter by both sites, with cost data kept in the normal finance reports.',
    why: 'It supports the move towards ownership with evidence and gives difficult topics, such as slow decisions, a neutral place. Cost is still visible but no longer leads the discussion.',
    changeIf: [
      'Headquarters wants cost figures first: show cost per result beside them, and introduce two ownership measures.',
      'Value streams are well established: measure results by stream, and keep a short appendix on the health of the site.',
      'The centre is less than a year old: watch hiring, onboarding and first deliveries before adding ownership measures.',
    ],
  },
  steps: [
    { title: 'Collect the reports in use', detail: 'Gather everything that is reported about the centre. Mark what leads to decisions and what only gets filed.' },
    { title: 'Agree what success means', detail: 'With the sponsor and two business units, describe in words what they hope to see in a year.' },
    { title: 'Pick measures for both sites', detail: 'Include at least two that depend on headquarters, such as time to decide or time to grant access. For delivery and flow, borrow the definitions of DORA and the Kanban Guide, so that neither site has to defend its own.' },
    { title: 'Define ownership precisely', detail: 'Write criteria for an owned slice, and test them on three examples that both sites know well.' },
    { title: 'Set the starting point', detail: 'Record present values without judgement. Note where the data is weak, and who will improve it.' },
    { title: 'Review together', detail: 'Let a different site present each quarter, and choose one improvement for each side.' },
  ],
  inputs: [
    'Present reports from finance, HR and delivery',
    'Vision for the centre and its target stage',
    'Decision log and request data from both sites',
    'Results that business units report for their streams',
  ],
  outputs: [
    'Joint scorecard with definitions and an owner for each measure',
    'Agreed criteria for end-to-end ownership',
    'First set of values, with notes on data quality',
    'Quarterly actions, one for each site at least',
  ],
  owner: {
    accountable: 'Head of the GCC, with the sponsoring executive as co-reader',
    supportedBy: ['Tribe leads', 'Finance and HR partners', 'Business unit representatives', 'Data analyst'],
    note: 'The centre maintains the scorecard. The sponsor agrees to discuss the measures that concern headquarters.',
  },
  templateIds: ['metrics-definition-sheet'],
  example: {
    illustrative: true,
    title: 'Adding the other half of the picture',
    context: 'A seed producer\'s centre is reviewed each month on cost, filled positions and tickets closed. All three look good, and yet projects run late.',
    body: [
      'The sites add decision delay to the scorecard. The first figures show that items wait 11 days for approval at headquarters, longer than they take to build.',
      'The sponsor halves the number of approvals. In the same review, the centre admits that six of its slices do not meet the new ownership criteria.',
      'After three quarters, the review opens with a business unit describing what changed for its farmers. Cost appears on the last page.',
    ],
  },
  antiPatterns: [
    { name: 'Savings forever', signal: 'Every presentation begins with the money saved compared with hiring at headquarters.', response: 'State it once, and spend the rest of the time on results and ownership.' },
    { name: 'League table of sites', signal: 'Locations are ranked by productivity, although their work is different.', response: 'Compare each value stream with its own past, and look for causes across sites.' },
    { name: 'Attrition as an HR number', signal: 'Leaving rates are reported to HR and are never discussed by business leaders.', response: 'Bring the reasons for losing key people to the joint review, as they often concern scope and influence.' },
    { name: 'Self-certified ownership', signal: 'The centre reports full ownership, and headquarters is surprised to hear it.', response: 'Let the business unit confirm each slice against the written criteria.' },
  ],
  measures: [
    { name: 'Balance of the scorecard', definition: 'Number of measures that depend on the centre, on headquarters and on both.', readingIt: 'If nearly all depend on the centre, it is an inspection tool. Restore the balance.' },
    { name: 'Actions completed by each site', definition: 'Improvements agreed at the joint review that were finished by the following one.', readingIt: 'Compare the sites gently. A lasting gap is a matter for the sponsor.' },
    { name: 'Use by business units', definition: 'Business units that refer to the joint scorecard in their own planning.', readingIt: 'Interest from the units shows that the measures describe something they value.' },
  ],
  sourceIds: ['dora-metrics', 'kanban-guide-2025'],
} satisfies ComponentContent
