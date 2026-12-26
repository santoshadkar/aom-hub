import type { ComponentContent } from '@/schema'

export default {
  componentId: 'leadership-culture-change',
  orgId: 'gcc',
  execSummary: [
    'Moving ownership to a centre asks two groups of leaders to change at once. Headquarters must let go, and the centre must step forward.',
    'We recommend pairing leaders across sites, with a few shared behaviours, and letting each pair practise on one real decision after another.',
    'Avoid explaining everything through national culture. Most silence comes from position and past reactions, and both can be changed.',
  ],
  purpose:
    'Help leaders at both sites to change their habits together, so that people at the centre speak openly, decide within their limits and are trusted when they do.',
  designQuestions: [
    { question: 'When did someone at the centre last say no to headquarters, and what followed?', whyItMatters: 'One story of a respected refusal does more than a year of encouragement.' },
    { question: 'What do managers at headquarters fear about the transfer?', whyItMatters: 'Some fear for their job, others for quality. Each concern needs a different answer.' },
    { question: 'Do local managers pass on decisions, or make them?', whyItMatters: 'A layer that only relays messages will slow the change, however willing the squads are.' },
    { question: 'How do people at each site signal disagreement?', whyItMatters: 'A pause, a question or a joke may be a clear objection to one side and invisible to the other.' },
    { question: 'Which leaders travel, and in which direction?', whyItMatters: 'If visits always go from headquarters to the centre for inspection, the relationship stays one-sided.' },
  ],
  options: [
    {
      name: 'Change led by headquarters',
      description: 'The parent company\'s transformation team designs the change and rolls it out to the centre.',
      pros: ['Fits the wider programme of the group.', 'Has budget and senior attention.'],
      cons: ['Repeats the pattern that it wants to end.', 'Local concerns are heard late.'],
      bestWhen: 'The whole group is changing and the centre is new.',
    },
    {
      name: 'Change led by the centre',
      description: 'Local leaders shape the change and ask headquarters for support when they need it.',
      pros: ['Builds confidence and visible leadership.', 'Moves at the speed of the centre.'],
      cons: ['Stops at the point where headquarters has to change.', 'May look like a local initiative.'],
      bestWhen: 'The main obstacles are inside the centre.',
    },
    {
      name: 'Paired leadership',
      description: 'Each important role in the change has a partner at the other site. Pairs work on real decisions and learn together.',
      pros: ['Both sides change at the same time.', 'Creates trust that survives reorganisations.'],
      cons: ['Takes time in the calendars of senior people.', 'Weak pairs must be noticed and changed.'],
      bestWhen: 'Ownership of real slices is about to move.',
    },
  ],
  recommendedDefault: {
    choice: 'Paired leadership for each slice in transfer, supported by a few behaviours that both sites agree and by visits in both directions.',
    why: 'Authority moves between people and not between sites. A pair that has solved five hard decisions together no longer needs a policy about trust.',
    changeIf: [
      'Headquarters is being reorganised: wait with new pairs until roles are clear, and strengthen local leadership meanwhile.',
      'A local leadership layer only relays messages: clarify its purpose and authority before starting with pairs.',
      'Travel is not possible: hold longer video sessions on one real topic, with informal time before and after.',
    ],
  },
  steps: [
    { title: 'Hear both sites separately', detail: 'Ask the same questions at each site about trust, decisions and fears. Compare the answers in a joint session.' },
    { title: 'Name the losses', detail: 'Discuss openly which roles at headquarters will change. Offer those people a credible next step.' },
    { title: 'Work with resistance at both sites', detail: 'Expect it at headquarters, where influence shrinks, and at the centre, where responsibility grows. Speak with each group about its own concern, and avoid one message for all.' },
    { title: 'Form the pairs', detail: 'Choose partners for each slice, with time reserved each week and one real decision to work on.' },
    { title: 'Agree how to disagree', detail: 'For example: written views before calls, each site opens one topic, and every objection receives an answer.' },
    { title: 'Practise deciding', detail: 'The leader at the centre decides within the limits, and the partner asks questions afterwards. Reverse decisions only for serious reasons.' },
    { title: 'Exchange visits with a purpose', detail: 'Send people from the centre to customers and business units, and people from headquarters to work inside squads.' },
    { title: 'Show the first owners', detail: 'Let squads present their own results to senior leaders, without a manager speaking for them.' },
  ],
  referenceTables: [
    {
      title: 'Letting go and stepping forward',
      caption: 'The two sides of each change in behaviour',
      columns: ['Situation', 'At headquarters', 'At the centre'],
      rows: [
        ['A decision within agreed limits', 'Ask to be informed, and do not approve', 'Decide, record the reason and share it'],
        ['An unrealistic request', 'Welcome a no, and ask what would be possible', 'Say no early, with facts and an alternative'],
        ['A mistake after a transfer', 'Ask what the team needs and keep the transfer in place', 'Explain the cause openly and lead the repair'],
        ['A joint call', 'Speak last, and leave pauses', 'Open a topic with your own proposal'],
        ['Praise for a success', 'Name the squad in front of the business', 'Present the result personally'],
      ],
    },
    {
      title: 'Handling resistance at both sites',
      caption: 'What lies behind common objections to a transfer, and how to answer',
      columns: ['Where and what you hear', 'Possible concern', 'What helps'],
      rows: [
        ['Headquarters: "Quality will suffer"', 'Fear of answering for errors made elsewhere', 'Agree on quality evidence, and on who answers from which date'],
        ['Headquarters: "It is faster if we do it"', 'Loss of a craft that gives pride', 'Ask the expert to coach, and give them a new problem to lead'],
        ['Headquarters: no objection, and no progress', 'Worry about the job, which nobody has mentioned', 'Speak in person about roles, with HR and a real offer'],
        ['Centre: "Please confirm in writing"', 'An earlier decision was punished', 'Let the sponsor defend the next decision in public'],
        ['Centre: "We are only support"', 'Doubt that authority will really move', 'Transfer one visible decision this month'],
      ],
    },
    {
      title: 'Psychological safety across distance',
      caption: 'Habits that make it easier to speak up on a call between two sites',
      columns: ['Situation', 'Habit'],
      rows: [
        ['Before the call', 'Collect questions in writing, so that nobody has to interrupt a senior person'],
        ['At the start', 'Let the site with fewer people in the room speak first'],
        ['When somebody disagrees', 'Thank them by name, and explore the point before you defend yours'],
        ['When there is silence', 'Wait, then ask what could go wrong, and not whether everybody agrees'],
        ['After the call', 'Invite second thoughts for a day before the decision is final'],
      ],
    },
  ],
  inputs: [
    'Interviews from both sites on trust and decisions',
    'Transfer plan with the roles that will change',
    'Present visits, exchanges and joint events',
    'Survey themes on speaking up, by site',
  ],
  outputs: [
    'Leadership pairs with one real decision each',
    'Agreed ways to disagree across sites',
    'Support plan for people whose roles change at headquarters',
    'Exchange plan in both directions',
  ],
  owner: {
    accountable: 'Sponsoring executive at headquarters',
    supportedBy: ['Head of the GCC', 'HR leads at both sites', 'Agile coaches', 'Global value stream owners'],
    note: 'The sponsor is accountable because letting go is the harder half. The Head of the GCC leads the work at the centre.',
  },
  templateIds: ['stakeholder-map', 'change-communication-plan'],
  example: {
    illustrative: true,
    title: 'The first respected no',
    context: 'A greeting card company moves its online shop to a squad at its centre. The squad agrees to every request from headquarters and then works at weekends.',
    body: [
      'The Product Owner at the centre is paired with the head of online sales. They agree that the Product Owner will decline or postpone at least one request in the next two weeks, with reasons.',
      'The Product Owner postpones a banner tool. The head of sales is surprised, reads the reasons and tells her own team that the decision stands.',
      'After that, requests arrive with more explanation and less urgency. In spring, the Product Owner spends a week in the shops of the parent company, and two sales managers join the squad for three days.',
    ],
  },
  antiPatterns: [
    { name: 'It is just their culture', signal: 'Every problem between the sites is explained by national character.', response: 'Look at reactions, authority and incentives first. Ask the people themselves what makes speaking up hard.' },
    { name: 'The royal visit', signal: 'Leaders come for two days of polished presentations and return with a good impression.', response: 'Replace half of the agenda with time inside squads and an open conversation without managers.' },
    { name: 'Delegation with a safety rope', signal: 'Authority has been transferred, but every decision is quietly checked again at headquarters.', response: 'Agree on what will be reviewed and when, and stop all other checks.' },
    { name: 'The filter layer', signal: 'Local managers soften every message, so that neither site hears the real concerns.', response: 'Create direct contact between squads and business units, and coach the managers in their new role.' },
  ],
  measures: [
    { name: 'Decisions reversed by headquarters', definition: 'Decisions within the agreed limits that were later changed by the other site.', readingIt: 'Study each one. Either the limits are unclear, or somebody has not yet let go.' },
    { name: 'Ease of speaking up', definition: 'How safe people at each site feel to disagree with senior people, from a short survey.', readingIt: 'Compare each site with its own past. Different habits of answering make comparisons between sites unreliable.' },
    { name: 'Balance of visits', definition: 'Working visits in each direction during half a year, with their purpose.', readingIt: 'Look for visits to customers and squads, not only for management reviews.' },
  ],
  sourceIds: ['dora-culture'],
} satisfies ComponentContent
