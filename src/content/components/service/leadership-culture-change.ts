import type { ComponentContent } from '@/schema'

export default {
  componentId: 'leadership-culture-change',
  orgId: 'service',
  execSummary: [
    'In a service firm, culture shows itself at two moments: when a project is in trouble, and when a larger client asks for the best person in your pod.',
    'We recommend that account leaders learn to receive bad news calmly, keep pods whole under pressure, and change one account at a time with the client involved.',
    'Clients change too. A firm that becomes agile alone will be pulled back by the next steering meeting.',
  ],
  purpose:
    'Give leaders in sales, delivery and accounts a small set of behaviours that keep pods stable and problems visible, and bring clients along in the change.',
  designQuestions: [
    { question: 'What happened to the last person who told a client that a date was at risk?', whyItMatters: 'Everybody in the firm knows the answer, and it sets the honesty of every report since.' },
    { question: 'Who may take a person out of a pod, and what must they show first?', whyItMatters: 'One such move under pressure teaches people that stable pods exist only on slides.' },
    { question: 'What do our account leaders lose in this change?', whyItMatters: 'Control over staffing and reserves was part of their safety. Unspoken loss turns into quiet resistance.' },
    { question: 'How will the client\'s middle managers explain this to their own bosses?', whyItMatters: 'They carry a risk by working differently with you. Equip them, or they will ask for the old reports.' },
    { question: 'Which people do consultants copy?', whyItMatters: 'Informal examples on large accounts shape behaviour more than any message from the top.' },
    { question: 'Do people in a pod feel safe to admit a mistake while the client is listening?', whyItMatters: 'This psychological safety is fragile in service work, since every error seems to have a price.' },
  ],
  options: [
    {
      name: 'Firm-wide programme',
      description: 'All business units adopt the new model together, led by a central change office.',
      pros: ['Sends a clear signal of commitment.', 'Gives sales one story for the market.'],
      cons: ['Ignores the different readiness of clients.', 'Many people are trained long before they can use it.'],
      bestWhen: 'The firm is small, or most of its work comes from similar contracts.',
    },
    {
      name: 'Account by account',
      description: 'Two or three willing accounts change first, with their clients. Others follow when results can be shown.',
      pros: ['Produces real stories that other clients believe.', 'Limits the commercial risk.'],
      cons: ['Two ways of working exist side by side for a while.', 'Sceptical accounts can wait too long.'],
      bestWhen: 'Clients and contracts vary widely, as in most service firms.',
    },
    {
      name: 'Client-led change',
      description: 'The firm joins the transformation of a major client and learns from it.',
      pros: ['Strong sponsorship and a shared language.', 'Deepens the relationship.'],
      cons: ['The firm depends on the client\'s choices and pace.', 'Lessons may not fit other accounts.'],
      bestWhen: 'One client provides much of the income and is already changing.',
    },
  ],
  recommendedDefault: {
    choice: 'Change account by account, starting where client and account leader both volunteer, with a short list of leadership behaviours that applies to the whole firm at once.',
    why: 'Practices depend on the client, but behaviour does not. Leaders can receive bad news well tomorrow, whatever the contract says. Early accounts then supply evidence in the firm\'s own language.',
    changeIf: [
      'A crisis affects many accounts: act on staffing rules for the whole firm first, and delay the rest.',
      'No client is ready: begin with an internal product or a support service that you control.',
      'The firm was formed by a merger: agree on common behaviours with leaders from every former company.',
    ],
  },
  steps: [
    { title: 'Listen to those close to clients', detail: 'Ask ten people from sales, pods and the bench what they would never say in a status meeting. Share the themes without names.' },
    { title: 'Choose three behaviours', detail: 'For example: thank people for early warnings, never move a pod member without the pod lead, and show clients the true state.' },
    { title: 'Practise difficult talks', detail: 'Let account leaders rehearse telling a client about a delay, with a colleague in the client\'s role.' },
    { title: 'Pick the first accounts', detail: 'Choose by willingness and visibility, not only by size. Agree with the client what both sides will try.' },
    { title: 'Map the people affected', detail: 'Include client managers, procurement and your own sales team. Note what each may gain or lose.' },
    { title: 'Listen to resistance', detail: 'Treat an objection as information. Ask what the person would lose, repeat it in your own words and change the plan if they are right.' },
    { title: 'Provide support in the account', detail: 'Place a coach beside the pod and the account leader for the first quarter. Avoid training that ends in a classroom.' },
    { title: 'Tell what happened', detail: 'Publish short stories from the first accounts, including what failed. Let the client tell part of it.' },
  ],
  referenceTables: [
    {
      title: 'Leadership behaviours',
      caption: 'What leaders in a service firm can do differently from tomorrow',
      columns: ['Moment', 'Old habit', 'New behaviour'],
      rows: [
        ['A pod reports a risk', 'Ask who is to blame and request a daily report', 'Thank them, ask what help they need and inform the client the same day'],
        ['A larger client wants your expert', 'Move the person by Monday', 'Offer a whole pod later, or advice for a few hours'],
        ['A client adds scope', 'Accept it, and expect the pod to absorb it', 'Show the options, and let the client exchange something of similar size'],
        ['A review is quiet', 'Praise the slides', 'Ask a user to try the result and wait for the reaction'],
        ['A quarter closes below plan', 'Stop training and raise billing', 'Look at rework and at contract fit first'],
      ],
    },
    {
      title: 'Handling resistance',
      caption: 'Common concerns in a service firm, and a response that respects them',
      columns: ['You hear', 'It may mean', 'A helpful response'],
      rows: [
        ['"Our client will never accept this"', 'I will be blamed if it goes wrong', 'Offer to join the first conversation, and share the risk openly'],
        ['"We need our people to be billable"', 'My own target has not changed', 'Change the target before you ask for the behaviour'],
        ['"We tried agile already"', 'The last attempt cost effort and changed nothing', 'Ask what failed, and remove that obstacle first'],
        ['"Procurement wants a fixed price"', 'I have no words to explain another model', 'Prepare one page together, with an example'],
        ['Silence in the meeting', 'It is not safe to disagree here', 'Speak in private, thank the person and act on one point visibly'],
      ],
    },
    {
      title: 'Building psychological safety',
      caption: 'Small habits for pods that work in front of a client',
      columns: ['Habit', 'What the leader does'],
      rows: [
        ['Speak about your own mistake first', 'Name it in front of the pod, and later in front of the client'],
        ['Thank before you ask', 'Reply to bad news with thanks, then with a question about help'],
        ['Protect the messenger', 'Tell the client about a problem yourself, without naming a culprit'],
        ['Close the loop', 'Say within a week what happened with a concern'],
      ],
    },
  ],
  inputs: [
    'Themes from conversations with pods, sales and the bench',
    'Client satisfaction and willingness to change',
    'Recent cases of pod members being moved',
    'Existing incentives for account and sales leaders',
  ],
  outputs: [
    'Three leadership behaviours, with examples from daily work',
    'Order of accounts for the change, with reasons',
    'Stakeholder map covering firm and client',
    'Communication plan with stories and dates',
  ],
  owner: {
    accountable: 'Managing Director or business unit head',
    supportedBy: ['Account leads', 'Head of Sales', 'Head of People', 'Agile coach'],
    note: 'The most senior leader has to go first. A coach can support this work but cannot lead it for them.',
  },
  templateIds: ['stakeholder-map', 'change-communication-plan'],
  example: {
    illustrative: true,
    title: 'The call that changed the tone',
    context: 'A firm works for a ferry operator. The pod knows that a booking release will be two weeks late, and nobody wants to tell the account leader before the holiday.',
    body: [
      'A tester mentions it in the corridor. The account leader thanks her, calls the client the same afternoon and brings two options.',
      'The client is annoyed for a day and then chooses the smaller release, which covers the holiday traffic. The leader tells the story at the next all-staff meeting and names the tester, with her consent.',
      'In the next quarter, three other pods report problems early. The firm adds "early warnings received" to its monthly leadership talk.',
    ],
  },
  antiPatterns: [
    { name: 'The rescue culture', signal: 'Leaders become heroes by taking over projects in trouble, and nobody asks why trouble was hidden.', response: 'Celebrate early warnings. After a rescue, look for the first moment at which someone knew.' },
    { name: 'Agile for the client only', signal: 'The firm sells agile coaching but plans its own people by the week in a spreadsheet.', response: 'Apply the model to one internal function, and speak openly about what is difficult.' },
    { name: 'Sales left outside', signal: 'New deals still promise fixed scope and named individuals.', response: 'Include sales leaders in the first accounts, and review their incentives with them.' },
    { name: 'Launch party, then silence', signal: 'A large event starts the change, and the next message comes a year later.', response: 'Plan small, regular messages from accounts, and answer questions within a week.' },
  ],
  measures: [
    { name: 'Early warnings', definition: 'Risks that pods raised before they affected the client, during a month.', readingIt: 'A rise at the beginning is good news. It means that people have started to trust the response.' },
    { name: 'Unplanned moves out of pods', definition: 'People taken from a pod without the agreement of its lead.', readingIt: 'Each case deserves a talk with the leader concerned. The number should approach zero.' },
    { name: 'Client view of openness', definition: 'What clients say when asked whether they hear about problems in good time.', readingIt: 'Ask two people at different levels. Their answers often differ, and the gap is informative.' },
  ],
  sourceIds: ['dora-culture'],
} satisfies ComponentContent
