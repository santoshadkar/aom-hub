import type { ComponentContent } from '@/schema'

export default {
  componentId: 'planning-ways-of-working',
  orgId: 'service',
  execSummary: [
    'A pod can only move at the speed at which its client reviews and decides. Choosing the cadence is therefore a joint decision, not a method choice by the firm.',
    'We recommend a short common cycle with one shared review, a Definition of Done that both companies sign, and forecasts given as ranges.',
    'Plan a quarter with the client at the level of outcomes, and leave the detail to each cycle.',
  ],
  purpose:
    'Set a planning rhythm that the client can truly keep, agree what "finished" means before money depends on it, and give both companies honest forecasts without fixing every detail.',
  designQuestions: [
    { question: 'How often can the client give useful feedback, week after week?', whyItMatters: 'A two-week cycle with a monthly client review is really a monthly cycle with extra meetings.' },
    { question: 'Does "done" include the client\'s own testing and approval?', whyItMatters: 'If not, finished work piles up at the boundary and invoices are disputed.' },
    { question: 'Is the work a stream of requests or a set of goals?', whyItMatters: 'Support requests suit continuous flow. Goals that need learning suit a regular planning cycle.' },
    { question: 'Whose tools, calendar and holidays does the pod follow?', whyItMatters: 'Small mismatches between two companies cause a surprising amount of missed time.' },
    { question: 'How do we give a date without pretending to be certain?', whyItMatters: 'A single date is heard as a promise. A range with a reason invites a sensible conversation.' },
  ],
  options: [
    {
      name: 'Scrum with joint reviews',
      description: 'Pod and client work in Sprints of a fixed length, with a shared review at the end of each one.',
      pros: ['Gives the client a dependable moment to steer.', 'Makes progress visible through working results.'],
      cons: ['Breaks down if the client owner misses reviews.', 'Urgent requests disturb the plan.'],
      bestWhen: 'The client has a Product Owner and the work moves towards a goal.',
    },
    {
      name: 'Continuous flow for support work',
      description: 'Requests are pulled when there is capacity, with limits on open work and agreed service classes.',
      pros: ['Handles urgent and routine work side by side.', 'Fits service levels and varied request sizes.'],
      cons: ['Larger improvements are easily postponed.', 'The client may miss a natural moment to review value.'],
      bestWhen: 'Most work arrives unplanned, as in a managed service.',
    },
    {
      name: 'Staged plan with agile teams inside',
      description: 'The contract keeps phases and milestones. The pod works in short cycles within each phase.',
      pros: ['Acceptable to clients who must report by milestone.', 'Allows the pod to learn within a stage.'],
      cons: ['Late phases still hide integration problems.', 'Two planning systems have to be kept in step.'],
      bestWhen: 'Client rules require stage approval and cannot be changed yet.',
    },
  ],
  recommendedDefault: {
    choice: 'Two-week cycles with a joint review for goal-based work, continuous flow for support work, and a light quarterly plan of outcomes with the client.',
    why: 'Two weeks is short enough to correct mistakes cheaply and long enough for most clients to prepare. Separating support work keeps urgent requests from breaking every plan.',
    changeIf: [
      'The client can only review monthly: keep the pod\'s rhythm, but plan and accept by month, and record the risk.',
      'Nearly all work is support: use flow alone, with a monthly look at improvements.',
      'Several vendors build one result: align all of them to one shared cycle and one integration day.',
    ],
  },
  steps: [
    { title: 'Check the client\'s real availability', detail: 'Look at calendars for the coming quarter, not at intentions. Book the reviews before agreeing on the cycle length.' },
    { title: 'Write one Definition of Done', detail: 'Include tests, documents, security checks and client acceptance. Attach it to the statement of work.' },
    { title: 'Agree a Definition of Ready with care', detail: 'Keep it to a few points that prevent wasted effort. It should start conversations and not block work.' },
    { title: 'Hold a quarterly outcome session', detail: 'With the client, choose two or three outcomes, known dates and dependencies on other parties.' },
    { title: 'Create the working agreement', detail: 'Settle tools, core hours, holidays, response times and how the two companies speak about problems.' },
    { title: 'Forecast from past delivery', detail: 'Use the pod\'s own history to give a likely range, and update it after each cycle.' },
    { title: 'Review the rhythm', detail: 'After three cycles, ask both sides what was skipped and why. Change the rhythm and not only the reminder.' },
  ],
  inputs: [
    'Client calendar, release windows and holiday periods',
    'Contract terms on acceptance, milestones and reporting',
    'Mix of planned goals and unplanned requests',
    'Delivery history of the pod, if it exists',
  ],
  outputs: [
    'Cadence agreed by both companies, with reviews already booked',
    'Shared Definition of Done attached to the contract',
    'Working agreement for pod and client',
    'Quarterly outcomes with a forecast range for each',
  ],
  owner: {
    accountable: 'Delivery lead, together with the client Product Owner',
    supportedBy: ['Scrum Master', 'Proxy Product Owner', 'Pod members', 'Client testers'],
    note: 'The delivery lead is accountable on your side. The pod and its Scrum Master design the daily practice themselves.',
  },
  templateIds: ['definition-of-ready-and-done', 'working-agreement', 'quarterly-planning-agenda'],
  example: {
    illustrative: true,
    title: 'A cadence that a museum could keep',
    context: 'A firm builds a visitor app for a museum. The pod works in two-week Sprints, but the museum\'s curator has joined one review in five.',
    body: [
      'The curator is free only on Monday mornings, when the museum is closed. The review had been set for Friday, the busiest day.',
      'The Sprint now ends on Monday at eleven. The Definition of Done gains one line: "Checked by a curator on a real device in the gallery".',
      'Bug reports from visitors go to a small flow board, limited to three open items. In the next quarter the curator attends every review but one.',
    ],
  },
  antiPatterns: [
    { name: 'Done, apart from testing', signal: 'Items are closed at the end of a cycle, and the client\'s test list keeps growing.', response: 'Include client acceptance in the definition, and plan their time as part of the cycle.' },
    { name: 'Review as a sales event', signal: 'The pod rehearses a polished demonstration and nobody from the client touches the product.', response: 'Hand over the keyboard, ask the client to complete a real task and stay quiet.' },
    { name: 'Velocity in the contract', signal: 'The agreement promises a number of story points for each Sprint.', response: 'Remove it. Points can grow without any gain in value. Refer to outcomes and accepted work.' },
    { name: 'One cadence for all clients', signal: 'The firm\'s standard demands the same meetings for a two-person support contract and a large programme.', response: 'Define the purpose each event must serve, and let the account choose the lightest form.' },
  ],
  measures: [
    { name: 'Client attendance at reviews', definition: 'Reviews attended by the client Product Owner or a deputy who can decide.', readingIt: 'Falling attendance is an early warning about value or timing. Ask before it turns into a dispute.' },
    { name: 'Finished but not accepted', definition: 'Work that the pod has completed and the client has not yet accepted, with its age.', readingIt: 'The oldest item usually shows which client step needs help.' },
    { name: 'Outcome goals met in the quarter', definition: 'Quarterly outcomes that both companies agree were reached.', readingIt: 'Discuss the reasons for each miss. Changed priorities are not a failure if they were agreed.' },
  ],
  sourceIds: ['scrum-guide-2020', 'kanban-guide-2025'],
} satisfies ComponentContent
