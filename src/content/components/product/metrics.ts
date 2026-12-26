import type { ComponentContent } from '@/schema'

export default {
  componentId: 'metrics',
  orgId: 'product',
  execSummary: [
    'Product companies rarely lack data. They lack agreement on which few numbers describe a healthy product and what to do when one of them moves.',
    'We recommend a simple tree that links team measures with customer behaviour and then with revenue, balanced by delivery and team health.',
    'Treat each number as the start of a question. A team that is punished for a falling number will soon find a way to make it rise.',
  ],
  purpose:
    'Connect daily team decisions with customer behaviour and business results, make trade-offs visible, and help teams to learn from what they release and not merely to report it.',
  designQuestions: [
    { question: 'Which customer behaviour comes before revenue?', whyItMatters: 'Teams can influence behaviour this month. Revenue follows later and has many causes.' },
    { question: 'What might get worse when this number gets better?', whyItMatters: 'More sign-ups may bring less suitable customers. A partner measure reveals such trade-offs.' },
    { question: 'Do all teams mean the same thing by "active user"?', whyItMatters: 'Different definitions lead to confident arguments about different facts.' },
    { question: 'How sure must we be before we act on a result?', whyItMatters: 'Small samples mislead. Waiting for certainty also has a cost. Agree on this beforehand.' },
    { question: 'Would customers be comfortable if they knew what we record?', whyItMatters: 'Trust is easily lost, and data collected without a purpose is mostly a risk.' },
  ],
  options: [
    {
      name: 'One leading measure for the company',
      description: 'All teams look at a single number that represents value for customers.',
      pros: ['Easy to communicate and to rally around.', 'Reduces debate about direction.'],
      cons: ['Teams far from it cannot see their effect.', 'Can be pushed up in ways that harm the product.'],
      bestWhen: 'There is one product and one dominant customer behaviour.',
    },
    {
      name: 'Metric tree',
      description: 'Company results split into customer behaviours, and those into measures that single teams can influence.',
      pros: ['Shows each team how its work contributes.', 'Reveals assumptions about cause and effect.'],
      cons: ['Takes time to build and to keep current.', 'Links in the tree may turn out to be wrong.'],
      bestWhen: 'Several teams serve different parts of the customer journey.',
    },
    {
      name: 'Free choice by each team',
      description: 'Teams select their own measures without a common structure.',
      pros: ['Strong sense of ownership.', 'Quick to begin and to change.'],
      cons: ['Leaders cannot see how the parts add up.', 'Definitions drift apart.'],
      bestWhen: 'The company is small or is exploring very different ideas.',
    },
  ],
  recommendedDefault: {
    choice: 'A metric tree with one or two measures for each team, a partner measure for each, and shared definitions for the central terms.',
    why: 'It gives teams a number they can move and shows leaders how the numbers connect. Partner measures protect against easy gains that customers would regret.',
    changeIf: [
      'You are still looking for a product that customers want: rely on conversations and a few signs of repeated use.',
      'Your customers are organisations: measure use across the whole account and the health of renewals, not only single users.',
      'Traffic is low: use trends and interviews, and avoid drawing conclusions from small experiments.',
    ],
  },
  steps: [
    { title: 'Draw the first tree', detail: 'Start with one business result, add the customer behaviours that drive it, and then the parts that teams can change.' },
    { title: 'Challenge the links', detail: 'For each line, ask what evidence supports it. Mark weak links as beliefs to be tested.' },
    { title: 'Add partner measures', detail: 'For every measure, name one that would warn you if it were being improved in a harmful way.' },
    { title: 'Settle the definitions', detail: 'Write down terms such as active, activated and retained in one place, with an owner and examples.' },
    { title: 'Include delivery and health', detail: 'Set flow, delivery and team health beside product measures, so that results are not bought with exhaustion. Use DORA for delivery and the Kanban Guide for flow, and do not invent your own versions.' },
    { title: 'Make it a weekly habit', detail: 'Have teams look at their measures each week, note one observation and decide whether to act.' },
    { title: 'Prune the data', detail: 'Stop collecting what nobody uses, particularly personal data. Tell customers plainly what remains.' },
  ],
  inputs: [
    'Product strategy, bets and team outcomes',
    'Behaviour data with its known gaps',
    'Privacy commitments and consent rules',
    'Delivery and incident data for each product area',
  ],
  outputs: [
    'Metric tree with beliefs marked for testing',
    'Shared dictionary of product terms',
    'One or two measures with partners for each team',
    'List of data that will no longer be collected',
  ],
  owner: {
    accountable: 'Chief Product Officer',
    supportedBy: ['Data lead', 'Product managers', 'Engineering leads', 'Privacy lead'],
    note: 'The data lead maintains the dictionary and the tools. Product managers answer for how their team uses the numbers.',
  },
  templateIds: ['metrics-definition-sheet'],
  example: {
    illustrative: true,
    title: 'More reminders, fewer friends',
    context: 'A plant care app wants people to open it more often. The team doubles the number of reminders, and daily opens rise at once.',
    body: [
      'The partner measure, reminders switched off, rises as well. Within a month, new customers stay for a shorter time than before.',
      'The team changes its measure from daily opens to "plants watered on time", which fits what customers want.',
      'Reminders now depend on the weather and on the plant. Opens fall slightly, more plants are cared for, and fewer customers leave. The tree is updated with what the team learned.',
    ],
  },
  antiPatterns: [
    { name: 'Vanity numbers', signal: 'Slides celebrate total downloads, a figure that can never go down.', response: 'Show how many recent customers reached value and returned.' },
    { name: 'Average customer', signal: 'A single figure hides that new customers struggle while old ones are content.', response: 'Look at groups by start date and by type of customer before drawing a conclusion.' },
    { name: 'Data as a weapon', signal: 'Teams bring figures to defend past decisions and leave out the others.', response: 'Agree the measure before the work starts, and ask for the least welcome result first.' },
    { name: 'Track everything, just in case', signal: 'Hundreds of events are recorded, and nobody can explain half of them.', response: 'Require a question, an owner and an end date for each new event.' },
  ],
  measures: [
    { name: 'Links tested', definition: 'Connections in the metric tree that have been checked against evidence in the past year.', readingIt: 'A tree without tests is an opinion. Expect some links to fail and be redrawn.' },
    { name: 'Decisions changed by data', definition: 'Cases in which a team changed its plan because of what a measure showed.', readingIt: 'Collect short stories. If there are none, people are reporting and not learning.' },
    { name: 'Terms with one definition', definition: 'Central product terms that have a single agreed meaning and are used that way.', readingIt: 'Check by asking two teams for the same figure. The answers should match.' },
  ],
  regulatedNote:
    'Behaviour data is often personal data. Confirm the legal basis, the storage period and the customer\'s choices with your privacy lead before adding new tracking.',
  sourceIds: ['dora-metrics', 'kanban-guide-2025'],
} satisfies ComponentContent
