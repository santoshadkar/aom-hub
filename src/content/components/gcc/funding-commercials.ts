import type { ComponentContent } from '@/schema'

export default {
  componentId: 'funding-commercials',
  orgId: 'gcc',
  execSummary: [
    'A centre funded by headcount is asked one question each year: can it cost less? A centre funded by value stream is asked a better one: what should it do next?',
    'We recommend moving gradually from the annual cost budget to stable squad funding shared with business units, starting with the slices that the centre already owns.',
    'Keep cost transparent. The aim is to add a view of value, not to hide the price.',
  ],
  purpose:
    'Change how the parent company pays for the centre, from seats in an annual budget to lasting teams linked with value streams, while keeping costs, transfer pricing and location choices in good order.',
  designQuestions: [
    { question: 'Do business units see a cost per person or the cost of a result?', whyItMatters: 'People negotiate over what they can see. If it is a day rate, the discussion will be about the day rate.' },
    { question: 'How difficult is it to move a squad to a more valuable goal in the middle of the year?', whyItMatters: 'If it needs a new budget request, people will stay busy with last year\'s ideas.' },
    { question: 'Who pays for training, platforms and improvement at the centre?', whyItMatters: 'Costs that no business unit will claim are the first to be cut.' },
    { question: 'What does a location add besides lower salaries?', whyItMatters: 'Skills, stability, overlap of hours and risk should all count when choosing where to grow.' },
    { question: 'Which tax and transfer pricing rules limit our choices?', whyItMatters: 'Money passing between group companies follows formal rules, so finance must help with the design.' },
  ],
  options: [
    {
      name: 'Annual cost budget by headcount',
      description: 'Headquarters approves a number of positions and a total cost for the year and shares it among functions.',
      pros: ['Familiar to finance and simple to control.', 'Gives the centre a predictable base for hiring.'],
      cons: ['Rewards size and makes savings the main success story.', 'Shifting effort during the year is slow.'],
      bestWhen: 'The centre is new and mainly needs to hire and settle.',
    },
    {
      name: 'Charge business units for services',
      description: 'The centre charges each business unit for the capacity or services that it uses.',
      pros: ['Makes demand and cost visible to those who ask.', 'Discourages casual requests.'],
      cons: ['Administration grows with each price and invoice.', 'Encourages units to haggle and to avoid shared investments.'],
      bestWhen: 'The centre offers clearly defined services to many independent units.',
    },
    {
      name: 'Value stream funding',
      description: 'The parent company funds a value stream for a period. Squads at the centre receive a stable share of it.',
      pros: ['Links money with outcomes and lets priorities move.', 'Treats both sites as one investment.'],
      cons: ['Depends on value stream owners with a real budget.', 'Finance needs new ways to forecast and report.'],
      bestWhen: 'The parent company manages at least some of its work by value stream.',
    },
  ],
  recommendedDefault: {
    choice: 'A mixed path: keep a base budget for the running of the centre, and move squads that own whole slices to value stream funding, one stream at a time.',
    why: 'It gives finance a controlled way to learn and protects basic needs such as training. Each stream that moves gives evidence for the next one.',
    changeIf: [
      'Headquarters has no value streams yet: fund stable squads for each business unit, and review them quarterly on results.',
      'The centre serves many unrelated units: use a simple service charge for shared capabilities, with few price levels.',
      'The parent company is under strong cost pressure: show cost per result early, before a general cut is proposed.',
    ],
  },
  steps: [
    { title: 'Show where the money goes', detail: 'Break down the present budget by squad, service, platform and site costs. Agree the figures with group finance.' },
    { title: 'Link cost with results', detail: 'For two or three slices, place the yearly cost beside what the business unit received.' },
    { title: 'Choose the first stream', detail: 'Pick one with a willing owner, a stable squad at the centre and a result that can be observed.' },
    { title: 'Agree the funding rules', detail: 'Set the period, the review rhythm, the freedom to change priorities and what requires a new decision.' },
    { title: 'Protect common investments', detail: 'Name a budget for learning, platforms and leadership, with an owner, so that it does not depend on goodwill.' },
    { title: 'Check tax and legal effects', detail: 'Ask group tax and local advisers to confirm how the new model affects transfer pricing and reporting.' },
    { title: 'Review the location strategy', detail: 'Once a year, use the criteria on the Location strategy page of this tab to compare sites before deciding where to grow.' },
  ],
  inputs: [
    'Current budget with allocation to functions and business units',
    'Transfer pricing policy and agreements inside the group',
    'Results achieved by the slices that the centre owns',
    'Data on skills, attrition and total cost by location',
  ],
  outputs: [
    'Clear cost view by squad, service and shared investment',
    'Funding rules for the first value stream',
    'Protected budget for learning and platforms',
    'Location criteria agreed with group leadership',
  ],
  owner: {
    accountable: 'Group finance director',
    supportedBy: ['Head of the GCC', 'Value stream owners', 'Group tax', 'Local finance lead'],
    note: 'Group finance has to own the change, because the new rules must be accepted in the yearly planning process. The centre brings the evidence.',
  },
  templateIds: ['location-scorecard', 'funding-sheet', 'hq-gcc-partnership-charter'],
  example: {
    illustrative: true,
    title: 'One stream leaves the headcount budget',
    context: 'A furniture group funds its centre by 340 positions. Each autumn, the discussion is about the number of seats.',
    body: [
      'The group picks its spare parts stream. Three squads at the centre and one at headquarters receive joint funding for a year, with a review each quarter.',
      'When customer returns rise in spring, the stream owner moves one squad to that problem within two weeks. In the past this would have needed a budget request.',
      'The rest of the centre stays on the old budget for now. Finance asks for two changes to the reports before the second stream begins.',
    ],
  },
  antiPatterns: [
    { name: 'The cheapest seat wins', signal: 'New work goes to whichever location has the lowest salary this year.', response: 'Compare total cost, including handoffs, attrition and delay, for a complete result.' },
    { name: 'Use it or lose it', signal: 'The centre hurries to fill positions in the last quarter, so that they are not removed.', response: 'Let unused funds be reviewed without an automatic cut to the next budget.' },
    { name: 'A price for everything', signal: 'Squads fill in charge codes for ten-minute conversations with another unit.', response: 'Charge for stable capacity or whole services, and let short help be free.' },
    { name: 'Value claims without the business', signal: 'The centre publishes large savings that no business unit recognises.', response: 'Report only benefits that the receiving unit has confirmed in its own words.' },
  ],
  measures: [
    { name: 'Share of funding by value stream', definition: 'Portion of the centre\'s budget that is tied to a value stream and not to a headcount plan.', readingIt: 'It should rise step by step. A jump without changed behaviour is only a change of label.' },
    { name: 'Time to move money', definition: 'Time needed to move a funded squad to a new priority during the year.', readingIt: 'This shows whether the new rules are real. Record the actual cases.' },
    { name: 'Confirmed value', definition: 'Results of funded slices that business units confirm in the quarterly review.', readingIt: 'Set it beside the cost of the slice. Avoid adding different types of benefit into one total.' },
  ],
  regulatedNote:
    'Rules on outsourcing within a group may apply even when the centre is wholly owned. Ask legal and compliance colleagues before you change service agreements.',
  regionalNote: {
    region: 'India',
    note: 'Entity type, special economic zone status and transfer pricing can affect how the centre may charge the group. Rules change, so take current advice from local tax specialists.',
  },
  sourceIds: [],
} satisfies ComponentContent
