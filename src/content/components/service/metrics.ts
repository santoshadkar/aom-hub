import type { ComponentContent } from '@/schema'

export default {
  componentId: 'metrics',
  orgId: 'service',
  execSummary: [
    'Service firms measure a great deal, mostly to prove that hours were worked and service levels met. Clients leave for reasons that those numbers never show.',
    'We recommend one small scorecard for each account, shared with the client, that places outcomes and satisfaction beside flow, quality and margin.',
    'Show the client the uncomfortable numbers too. A shared problem is easier to solve than a discovered one.',
  ],
  purpose:
    'Give client and firm the same short set of facts about value, flow, quality, commercial health and the pod\'s wellbeing, so that both can act early and neither has to argue over data.',
  designQuestions: [
    { question: 'Which numbers would help the client to make a better decision?', whyItMatters: 'Reports that answer no question become a monthly cost that nobody dares to stop.' },
    { question: 'Which measures do we keep from the client, and could we defend that?', whyItMatters: 'Margin may be private. A hidden quality problem will not stay hidden.' },
    { question: 'Can a service level be met while users are unhappy?', whyItMatters: 'If it can, the service level needs a companion that reflects the user\'s experience.' },
    { question: 'Do our measures punish the pod for client delays?', whyItMatters: 'Separating active and waiting time keeps the discussion fair to both companies.' },
    { question: 'How do we learn across accounts without ranking them?', whyItMatters: 'Rankings encourage pods to choose easy work and to hide their trouble.' },
  ],
  options: [
    {
      name: 'Contract reporting',
      description: 'The account reports only what the contract requires, such as service levels, hours and milestones.',
      pros: ['Meets obligations with little effort.', 'Leaves no doubt about what will be judged.'],
      cons: ['Says nothing about value or future risk.', 'Focuses attention on avoiding penalties.'],
      bestWhen: 'The service is small, stable and rarely discussed.',
    },
    {
      name: 'Shared account scorecard',
      description: 'Client and firm agree eight to ten measures across five areas and review them together every month.',
      pros: ['Links commercial talks to evidence on value.', 'Shows problems while they are still small.'],
      cons: ['The client must supply some of the data.', 'Requires trust to show weak results.'],
      bestWhen: 'The relationship is important to both sides.',
    },
    {
      name: 'Central performance office',
      description: 'A central group collects the same data from all accounts and publishes comparisons.',
      pros: ['Gives leaders one view of the whole firm.', 'Consistent definitions across accounts.'],
      cons: ['Pods feel inspected and start to polish the data.', 'Differences between clients make comparisons unfair.'],
      bestWhen: 'Used only for definitions and tooling, not for judgement.',
    },
  ],
  recommendedDefault: {
    choice: 'A shared account scorecard with at most ten measures, a common set of definitions across the firm, and internal margin data kept in a separate view.',
    why: 'It is small enough to be read and broad enough to show trade-offs. Common definitions let leaders notice patterns across accounts without comparing pods.',
    changeIf: [
      'The client will not share outcome data: begin with a short satisfaction conversation, and ask again after a quarter.',
      'The contract has strict penalties: keep those measures apart, and add one user experience measure beside each of them.',
      'The account is new: start with three measures, and add others only when a question calls for them.',
    ],
  },
  steps: [
    { title: 'Begin with decisions', detail: 'Ask client and firm which decisions they will face in the next quarter, and what they need to know for each.' },
    { title: 'Choose a balanced set', detail: 'Pick one or two measures for outcome, flow, quality, delivery and team health. DORA\'s delivery metrics and the flow measures of the Kanban Guide are ready to use. Add commercial health in the internal view.' },
    { title: 'Write exact definitions', detail: 'State when the clock starts and stops, what is excluded and where the data comes from. Test it on ten past items.' },
    { title: 'Add a companion to each service level', detail: 'For example, place the user\'s rating of the solution beside the response time.' },
    { title: 'Show trends', detail: 'Plot at least several months. Ask what changed in the system, before asking who did something.' },
    { title: 'Drop a measure each quarter', detail: 'Remove what led to no decision. Add a new one only for a new question.' },
  ],
  inputs: [
    'Service levels and reporting duties in the contract',
    'Data from the client\'s and the firm\'s work tools',
    'Client satisfaction conversations and complaints',
    'Account margin, rework and staffing changes',
  ],
  outputs: [
    'Shared scorecard with definitions and data owners',
    'Internal view of margin and unpaid effort',
    'Monthly review with one agreed improvement',
    'Firm-wide catalogue of metric definitions',
  ],
  owner: {
    accountable: 'Account lead',
    supportedBy: ['Client Product Owner', 'Delivery lead', 'Finance partner', 'Pod members'],
    note: 'The account lead owns the scorecard. The delivery function owns the common definitions.',
  },
  templateIds: ['metrics-definition-sheet'],
  example: {
    illustrative: true,
    title: 'All targets met, client unhappy',
    context: 'A help desk for a furniture retailer meets every service level for a year. The client still asks other firms for offers.',
    body: [
      'Conversations with shop staff show that tickets are closed quickly and often come back. The measure counts response time, not solutions.',
      'Client and firm add two measures, tickets reopened within a week and a one-question rating by shop staff. The first results are poor, and both companies see them on the same day.',
      'The pod finds that one stock screen causes a third of repeat tickets. The client funds a repair, and the conversation about other firms fades.',
    ],
  },
  antiPatterns: [
    { name: 'Utilisation as performance', signal: 'The first number in each review is the share of hours billed.', response: 'Move it to the finance view, and open with what the client gained.' },
    { name: 'Comparing velocity between pods', signal: 'A manager asks why one pod delivers 30 points and another delivers 60.', response: 'Explain that points are private to each team, and offer flow and outcome trends instead.' },
    { name: 'Two versions of the truth', signal: 'Client and firm bring different figures for the same month.', response: 'Agree one source and one definition, and correct the data together.' },
    { name: 'The hundred-line dashboard', signal: 'The report shows everything, and nobody can name the main message.', response: 'Keep ten measures, and write one sentence on what they mean this month.' },
  ],
  measures: [
    { name: 'Decisions based on the scorecard', definition: 'Reviews in which at least one decision or experiment followed from the data.', readingIt: 'If most reviews lead to nothing, the measures do not match the questions.' },
    { name: 'Agreement on the data', definition: 'Disputes between client and firm about the correctness of a figure.', readingIt: 'Disputes should become rare after the first months. If not, return to the definitions.' },
    { name: 'Effort to produce', definition: 'Hours needed each month to prepare the scorecard.', readingIt: 'Automate or remove whatever takes longest. Manual work here is time taken from clients.' },
  ],
  sourceIds: ['dora-metrics', 'kanban-guide-2025'],
} satisfies ComponentContent
