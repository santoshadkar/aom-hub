import type { ComponentContent } from '@/schema'

export default {
  componentId: 'governance',
  orgId: 'gcc',
  execSummary: [
    'Centres often inherit all of the parent company\'s governance and then add local layers. The same change may be reviewed in two countries.',
    'We recommend a single decision forum for each topic, agreed by both sites, with routine approvals replaced by controls that run inside the work.',
    'A partnership charter records the arrangement and gives either site a respectful way to say that it is not working.',
  ],
  purpose:
    'Meet the parent company\'s control needs without a second layer at the centre, make sure each matter is decided once, and give both sites an equal voice in how the partnership runs.',
  designQuestions: [
    { question: 'Which topics are discussed in both a local and a global forum?', whyItMatters: 'Double review delays work and allows two different answers.' },
    { question: 'Does the centre have a vote in global forums, or only a report to present?', whyItMatters: 'People commit to decisions they helped to make and only comply with the others.' },
    { question: 'Which controls could be proved automatically?', whyItMatters: 'Automatic evidence works in every time zone and satisfies auditors better than minutes.' },
    { question: 'How fairly are meeting times shared between the sites?', whyItMatters: 'A forum that always suits one site will slowly lose honest participation from the other.' },
    { question: 'How can either site raise a problem with the partnership itself?', whyItMatters: 'Concerns about the relationship seldom fit on an agenda about delivery, so they go underground.' },
    { question: 'What may a squad escalate directly, and to whom, while the other site is asleep?', whyItMatters: 'Without a clear path, people wait until morning or send a message to everyone.' },
  ],
  options: [
    {
      name: 'Global governance only',
      description: 'The centre follows the parent company\'s forums and has none of its own, except for site matters.',
      pros: ['One set of rules for the whole group.', 'Avoids building a separate local bureaucracy.'],
      cons: ['Small local matters must queue for a global agenda.', 'Meeting hours usually favour headquarters.'],
      bestWhen: 'The centre is small and its work is closely tied to teams at headquarters.',
    },
    {
      name: 'Local forum plus global forum',
      description: 'The centre reviews matters locally first and then takes them to the global forum.',
      pros: ['Local leaders gain experience and oversight.', 'Issues reach headquarters better prepared.'],
      cons: ['Most matters are examined twice.', 'Responsibility becomes blurred when the two forums differ.'],
      bestWhen: 'Local law or a local board demands separate oversight of certain topics.',
    },
    {
      name: 'One forum per topic, with delegated limits',
      description: 'Each topic has a single forum, held at whichever site is closest to the work. Limits define what must go higher.',
      pros: ['Every matter is settled once.', 'Shows real trust in the centre where it hosts the forum.'],
      cons: ['Requires careful agreement about topics and limits.', 'Some senior people will lose a forum that they lead.'],
      bestWhen: 'Both sites already share goals and at least some decisions have moved to the centre.',
    },
  ],
  recommendedDefault: {
    choice: 'One forum per topic with delegated limits, supported by a partnership charter and a quarterly joint review of the relationship.',
    why: 'Deciding each matter once removes a whole class of delay. The charter turns delicate questions about trust and fairness into a normal agenda item.',
    changeIf: [
      'The centre is a separate legal entity with its own board: keep the forums the law requires and limit them to those topics.',
      'The centre opened recently: use the global forums at first, and give local leaders seats and voting rights in them.',
      'Audit findings are open: keep the extra review until they are closed, and write down the date on which it ends.',
    ],
  },
  steps: [
    { title: 'Draw both sets of forums', detail: 'Place local and global meetings side by side. Link those that discuss the same topic or approve the same item.' },
    { title: 'Follow one change through them', detail: 'Count how often it was presented and what altered each time. Bring this example to the design session.' },
    { title: 'Assign each topic a home', detail: 'Choose one forum, its host site, its chair and the limit above which a matter must go higher.' },
    { title: 'Agree the escalation path', detail: 'Pair each role with a counterpart at the other site, set a response time in working hours and name a deputy for the hours when one site is closed.' },
    { title: 'Automate routine evidence', detail: 'With risk and audit colleagues, pick controls that the delivery tools can record, such as peer review and test results.' },
    { title: 'Write the partnership charter', detail: 'Cover shared goals, decision rights, response times, fair meeting hours and how to raise a concern.' },
    { title: 'Hold the first joint review', detail: 'Ask both sites the same five questions about the partnership, compare the answers and agree two improvements.' },
  ],
  referenceTables: [
    {
      title: 'Escalation path across sites',
      caption: 'A recommended path. Adapt the times to your shared hours',
      columns: ['What is stuck', 'First contact', 'If there is no answer in time'],
      rows: [
        ['A question about the product', 'Product Owner at the centre', 'Global value stream owner, by the next shared hour'],
        ['A dependency on another squad', 'The other squad directly', 'Both tribe leads, at the weekly dependency call at the latest'],
        ['Missing access or approval', 'The named owner of that control', 'Head of the GCC and the sponsor, with the age of the request'],
        ['A serious incident in live service', 'The squad on call, which may act within its limits', 'Incident lead at the site that is awake'],
        ['A concern about the partnership', 'The leader pair for the slice', 'Sponsoring executive, before the quarterly review'],
      ],
    },
  ],
  inputs: [
    'Terms of reference for local and global forums',
    'Parent company control framework and audit findings',
    'Local legal duties of the centre as an entity',
    'Views from both sites about response times and fairness',
  ],
  outputs: [
    'Single forum map with host site and delegated limits',
    'Signed HQ-GCC partnership charter',
    'List of controls that are now evidenced by tools',
    'Calendar of forums with shared or rotating hours',
    'Escalation path with paired roles, deputies and response times',
  ],
  owner: {
    accountable: 'Global Chief Operating Officer or equivalent',
    supportedBy: ['Head of the GCC', 'Group risk and compliance', 'Internal audit', 'Local legal counsel'],
    note: 'Closing or moving forums affects both sites, so it needs a leader with authority over both. The head of the centre is an equal author of the charter.',
  },
  templateIds: ['forum-charter', 'hq-gcc-partnership-charter', 'decision-rights-matrix'],
  example: {
    illustrative: true,
    title: 'One release review in place of two',
    context: 'A hotel technology group reviews each release at its centre on Tuesday and again at headquarters on Thursday. The second review rarely changes anything.',
    body: [
      'Looking back over two quarters, the sites find two releases that the second review altered. Both concerned payment services.',
      'They keep one forum, hosted at the centre. Payment releases go to a risk specialist at headquarters, who replies in writing within one day.',
      'The charter includes a promise from each side. The centre will report failed checks at once, and headquarters will not reopen a release after it has been approved.',
    ],
  },
  antiPatterns: [
    { name: 'The rehearsal meeting', signal: 'A local meeting exists only to prepare for the global meeting on the same subject.', response: 'Send the people who do the work to the global forum directly, and cancel the rehearsal.' },
    { name: 'A seat without a voice', signal: 'Leaders from the centre join each call, present a slide and are never asked for a view.', response: 'Give the centre ownership of some agenda items and voting rights on the topics it hosts.' },
    { name: 'Control by distance', signal: 'The centre needs extra sign-offs that teams doing the same work at headquarters do not.', response: 'Apply one rule based on risk, not location. Ask for evidence before allowing an exception.' },
    { name: 'The charter in a drawer', signal: 'People remember signing a charter but cannot say what it changed.', response: 'Open each joint review by checking the promises made by each site.' },
  ],
  measures: [
    { name: 'Matters reviewed twice', definition: 'Items that needed a decision in both a local and a global forum during the quarter.', readingIt: 'The target is close to zero, apart from legal duties. Ask why for every one that remains.' },
    { name: 'Charter promises kept', definition: 'Commitments in the partnership charter that both sites agree were met in the quarter.', readingIt: 'Let each site score the other first. Differences make the best discussion.' },
    { name: 'Meeting burden outside core hours', definition: 'Hours that staff at each site spend in joint forums outside their normal working day.', readingIt: 'Compare the sites, not the people. A lopsided result means that the calendar needs attention.' },
  ],
  regulatedNote:
    'Regulators in more than one country may have an interest in the same control. Ask compliance colleagues to confirm that a single forum satisfies each of them before you close the other.',
  sourceIds: [],
} satisfies ComponentContent
