import type { ComponentContent } from '@/schema'

export default {
  componentId: 'planning-ways-of-working',
  orgId: 'product',
  execSummary: [
    'Product teams do two kinds of work at once: finding out what is worth building, and building it well. A plan that covers only the second will fill up with guesses.',
    'We recommend that discovery and delivery run side by side in every team, with a light quarterly conversation about outcomes and freedom to choose Sprints or flow.',
    'Standardise the few things that other teams depend on. Leave the rest to the team.',
  ],
  purpose:
    'Help teams to learn and deliver in the same week, line up around shared outcomes without heavy planning events, and keep quality high while each team works in the way that suits it.',
  designQuestions: [
    { question: 'Where in the week does discovery happen, and who protects it?', whyItMatters: 'Without a fixed place, customer contact is the first thing to go when a release is close.' },
    { question: 'What must be the same in every team, and what may differ?', whyItMatters: 'Too much standardisation weakens ownership. Too little makes joint work painful.' },
    { question: 'How far ahead do marketing and sales need to know?', whyItMatters: 'They have real lead times. Ignoring them creates pressure for false certainty later.' },
    { question: 'Does "done" mean released, or used and measured?', whyItMatters: 'A team that stops at release never learns whether its work helped anyone.' },
    { question: 'How much of a planning session changes what people do next?', whyItMatters: 'If the plan is the same afterwards, the session was a presentation.' },
  ],
  options: [
    {
      name: 'Sprints in every team',
      description: 'All teams use the same Sprint length and events, with a common demonstration day.',
      pros: ['Easy to coordinate and to explain to new people.', 'Gives a regular moment for reflection.'],
      cons: ['Teams that release daily may find the cycle artificial.', 'Discovery work does not always fit into equal boxes.'],
      bestWhen: 'Teams are new to agile work or still depend on each other for releases.',
    },
    {
      name: 'Dual-track flow',
      description: 'Discovery and delivery run on one visible board, each with a limit on open work. Items move when they are ready.',
      pros: ['Makes the balance of learning and building visible.', 'Allows release whenever a change is ready.'],
      cons: ['Needs discipline to hold reviews without a Sprint end.', 'Hard for newcomers to see what comes next.'],
      bestWhen: 'The team releases often and has regular access to customers.',
    },
    {
      name: 'Longer fixed cycles for a bet',
      description: 'A team takes one shaped problem for several weeks, followed by a short period for repairs and preparation.',
      pros: ['Offers long, quiet stretches for demanding work.', 'Limits how much time an idea can consume.'],
      cons: ['Mistakes in shaping are discovered late.', 'Support work needs a separate home.'],
      bestWhen: 'Experienced teams work on substantial features with few interruptions.',
    },
  ],
  recommendedDefault: {
    choice: 'Dual-track work in every team, with the team choosing Sprints or flow, a shared quarterly outcome review and a few company-wide agreements.',
    why: 'It protects learning, respects differences between teams and still gives the company a common pulse. The shared agreements cover only what others rely on, such as release notes and support duties.',
    changeIf: [
      'Teams cannot yet release independently: use a common Sprint until the software is separated.',
      'A team is mostly new: begin with Scrum as described in the Scrum Guide, then adapt after a few months.',
      'Several teams must launch together: add a temporary weekly coordination meeting with a clear end.',
    ],
  },
  steps: [
    { title: 'Make both tracks visible', detail: 'Put discovery and delivery on the same board, with separate limits. Look at both in the daily conversation.' },
    { title: 'Set the minimum agreements', detail: 'Decide what every team must do alike: the quality bar, support duty, release notes and shared dates.' },
    { title: 'Let teams choose their rhythm', detail: 'Ask each team to describe its cadence in its working agreement and to review the choice every quarter.' },
    { title: 'Extend the meaning of done', detail: 'Add monitoring in place, accessibility checked, support informed and a date to look at the results.' },
    { title: 'Run a light quarterly session', detail: 'Teams share what they learned, their next outcome and the help they need. Keep it to half a day.' },
    { title: 'Serve those who need notice', detail: 'Give marketing, sales and support a simple view of likely releases with a level of confidence.' },
  ],
  inputs: [
    'Active product bets and team outcomes',
    'Release dependencies between teams',
    'Lead times needed by marketing, sales and support',
    'Observations from team retrospectives',
  ],
  outputs: [
    'Working agreement for each team, including its chosen rhythm',
    'Short list of company-wide agreements',
    'Definition of Done that includes measurement after release',
    'Quarterly outcome review with requests for help',
  ],
  owner: {
    accountable: 'Each product team for its own rhythm, and the Chief Product Officer for the shared agreements',
    supportedBy: ['Engineering managers', 'Agile coach', 'Product marketing', 'Customer support lead'],
    note: 'Keep the shared list short. Every addition should name the team that suffers without it.',
  },
  templateIds: ['working-agreement', 'definition-of-ready-and-done', 'quarterly-planning-agenda'],
  example: {
    illustrative: true,
    title: 'Three teams, three rhythms',
    context: 'A company with a podcast app asks all its teams to work in two-week Sprints. The search team releases daily and holds a Sprint review for work that users have had for days.',
    body: [
      'The company reduces its rules to four: a shared quality bar, a support rota, clear release notes and one quarterly review.',
      'Search moves to dual-track flow with a limit of three delivery items. The player team keeps its Sprints, since app stores set the pace. The billing team tries a longer cycle.',
      'After a quarter, billing returns to Sprints because repairs kept interrupting. The quarterly review uses this as a story about learning and not as a failure.',
    ],
  },
  antiPatterns: [
    { name: 'Discovery on Friday afternoon', signal: 'Customer interviews are planned for whatever time is left, and usually cancelled.', response: 'Book a fixed weekly slot with customers a month ahead, before the topics are known.' },
    { name: 'Big room, small change', signal: 'Two days of planning produce a wall of notes that nobody opens again.', response: 'Shorten the event, share drafts beforehand and discuss only outcomes, conflicts and requests.' },
    { name: 'Released and forgotten', signal: 'Nobody can say whether last month\'s main feature is used.', response: 'Add the date of the results check to the item, and keep it open until then.' },
    { name: 'Rules for one team\'s mistake', signal: 'A new company-wide process appears after a single team had a difficult month.', response: 'Help that team directly. Make a general rule only if several teams have the same problem.' },
  ],
  measures: [
    { name: 'Balance of the two tracks', definition: 'Share of team time spent on learning compared with building over the last month.', readingIt: 'There is no correct ratio. Look for months in which learning vanished, and ask what replaced it.' },
    { name: 'Results reviewed after release', definition: 'Significant releases whose effect was checked on the planned date.', readingIt: 'If the number is low, teams are treating release as the finish line.' },
    { name: 'Planning effort', definition: 'Hours that people spend in planning events during a quarter.', readingIt: 'Set it beside what the events changed. Fewer hours are good only if teams remain aligned.' },
  ],
  sourceIds: ['scrum-guide-2020', 'kanban-guide-2025'],
} satisfies ComponentContent
