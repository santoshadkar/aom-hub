import type { ComponentContent } from '@/schema'

export default {
  componentId: 'tools-data',
  orgId: 'product',
  execSummary: [
    'Two kinds of data steer a product company: what teams are working on, and what customers are doing. The first is usually over-managed and the second under-defined.',
    'We recommend a light work tool that each team shapes for itself, and strict shared definitions for product data, with named owners.',
    'Be generous with workflows and exact with definitions.',
  ],
  purpose:
    'Give teams tools that stay out of their way, and give the whole company trustworthy data about customers and the product, so that people discuss choices and not numbers.',
  designQuestions: [
    { question: 'Which information about work do other teams truly need?', whyItMatters: 'Usually it is the current goal, the main dependencies and likely releases. The rest is private to the team.' },
    { question: 'How long does it take to answer a simple question about customers?', whyItMatters: 'If people wait days for an analyst, they will decide without the data.' },
    { question: 'Who may add or change an event in the product data?', whyItMatters: 'Uncontrolled changes break reports silently, and trust is slow to return.' },
    { question: 'Where do interviews, tests and lessons live?', whyItMatters: 'Insights kept in personal notes are lost when a person changes teams.' },
    { question: 'How many tools do we pay for that do nearly the same?', whyItMatters: 'Fast growth leaves overlapping subscriptions and scattered knowledge.' },
  ],
  options: [
    {
      name: 'Every team chooses its tools',
      description: 'Teams pick whatever suits them for planning, documents and analysis.',
      pros: ['Teams move quickly and like their set-up.', 'New ideas enter the company easily.'],
      cons: ['Information cannot be found across teams.', 'Security and cost are difficult to control.'],
      bestWhen: 'The company has only two or three teams.',
    },
    {
      name: 'Common core, free edges',
      description: 'The company shares one work tool, one place for knowledge and one data platform. Teams set up their own boards.',
      pros: ['People can find things, and can still work in their own way.', 'New employees learn one set of tools.'],
      cons: ['Requires regular tidying.', 'Some teams give up a favourite tool.'],
      bestWhen: 'Several teams depend on each other\'s information.',
    },
    {
      name: 'Integrated suite with fixed process',
      description: 'One product covers planning, delivery and reports, with the same workflow for everyone.',
      pros: ['Complete picture for leaders.', 'Simple to administer.'],
      cons: ['Teams serve the tool and not the customer.', 'Hard to leave once everything depends on it.'],
      bestWhen: 'Strict traceability is needed, for example in safety-related products.',
    },
  ],
  recommendedDefault: {
    choice: 'A common core with free edges for work tools, and a governed product data platform with an owner and a definition for each central term.',
    why: 'Differences between boards harm nobody. Differences between definitions of "customer" harm every discussion. Control belongs where confusion is expensive.',
    changeIf: [
      'Customers or law require full traceability: use a fixed workflow for the affected product area only.',
      'There is no analyst yet: start with ten well-defined events, and avoid buying a large platform.',
      'You serve business customers: model accounts and users separately from the first day.',
    ],
  },
  steps: [
    { title: 'Settle the common core', detail: 'Choose one tool each for work, knowledge, design and product data. Set a date for closing the others.' },
    { title: 'Keep the hierarchy short', detail: 'Connect daily work with an outcome in as few levels as possible. Teams may add their own detail below, but not new levels above.' },
    { title: 'Share only three things', detail: 'Ask each team to keep its goal, its dependencies and its likely releases current. Leave the board to the team.' },
    { title: 'Create a tracking plan', detail: 'List each event with its name, meaning, owner and the question it answers. Review changes like code.' },
    { title: 'Build a library of insights', detail: 'Store interviews and test results in a common place, with a date, the type of customer and the consent given.' },
    { title: 'Offer self-service answers', detail: 'Prepare trusted views for the twenty most common questions, and teach each team to use them.' },
    { title: 'Clean up every quarter', detail: 'Archive stale boards, delete unused events and cancel tools that few people open.' },
  ],
  referenceTables: [
    {
      title: 'Who owns which data',
      caption: 'A recommended starting point for ownership in a product company',
      columns: ['Data', 'Owner', 'Rule'],
      rows: [
        ['Product events', 'The team that builds the feature', 'Named and described in the tracking plan before release'],
        ['Central terms, such as active customer', 'Data lead', 'One definition, changed only with notice'],
        ['Customer interviews and tests', 'The team that ran them', 'Stored with consent, and removed when it expires'],
        ['Revenue and plans', 'Finance lead', 'Taken from the billing system only'],
        ['Work items', 'Each team', 'Free format, apart from goal, dependencies and releases'],
      ],
    },
    {
      title: 'Work item hierarchy',
      caption: 'A short set of levels for Jira or a similar tool',
      columns: ['Level', 'Question it answers', 'Kept up to date by'],
      rows: [
        ['Product bet', 'What do we believe, and what would prove us wrong?', 'Bet owner'],
        ['Team outcome', 'Which customer behaviour do we want to change this quarter?', 'Product manager'],
        ['Opportunity', 'Which customer problem are we exploring?', 'Product trio'],
        ['Delivery item', 'Which small change can customers use next?', 'Product team'],
        ['Health work', 'Which debt or defect slows us or hurts customers?', 'Engineering lead'],
      ],
    },
  ],
  inputs: [
    'List of tools with cost, users and overlap',
    'Present events and the reports that depend on them',
    'Frequent questions from product teams and leaders',
    'Privacy commitments made to customers',
  ],
  outputs: [
    'Common tool core with closing dates for the rest',
    'Tracking plan with an owner for each event',
    'Searchable library of customer insights',
    'Trusted self-service views for frequent questions',
    'Short work item hierarchy that links daily work with outcomes',
  ],
  owner: {
    accountable: 'Chief Technology Officer',
    supportedBy: ['Data lead', 'Product managers', 'Privacy lead', 'Platform group'],
    note: 'The data lead runs the tracking plan and the definitions each day. The CTO decides on the tool core.',
  },
  templateIds: ['tool-data-map'],
  example: {
    illustrative: true,
    title: 'Three answers to one question',
    context: 'A language learning app asks how many people finish their first lesson. Marketing, product and finance arrive at three different numbers.',
    body: [
      'Each number is correct for its own definition. One counts opened lessons, one counts completed lessons and the third counts paying customers only.',
      'The data lead publishes a definition and removes two old events. Any new event now needs a sentence about the question it answers.',
      'The teams keep their very different boards. Nobody misses the plan to force them into one workflow, since the shared page with goals and releases is enough.',
    ],
  },
  antiPatterns: [
    { name: 'Administrator as process owner', signal: 'The person who configures the work tool ends up defining how teams work.', response: 'Let teams describe their way of working first, and then set up the tool.' },
    { name: 'Data swamp', signal: 'Everything is collected, and people ask an old colleague which table is right.', response: 'Certify a small set of tables, and hide or delete the rest.' },
    { name: 'A tool for every problem', signal: 'A difficulty in cooperation leads to a new subscription.', response: 'Try a conversation and a simple page for a month before buying anything.' },
    { name: 'Research in private notes', signal: 'A new product manager interviews the same customers about the same topic.', response: 'Store insights together, and search them at the beginning of each discovery task.' },
  ],
  measures: [
    { name: 'Time to a trusted answer', definition: 'Time that a team needs to answer a normal question about customer behaviour.', readingIt: 'Test it with three real questions each quarter, and improve the slowest one.' },
    { name: 'Events with an owner and purpose', definition: 'Tracked events that have a named owner and a question they answer.', readingIt: 'Delete those without either. Fewer events are cheaper and easier to protect.' },
    { name: 'Tools with few users', definition: 'Subscriptions opened by only a handful of people in the last month.', readingIt: 'Ask those people what they need before you cancel anything.' },
  ],
  regulatedNote:
    'Privacy law in many countries gives people a right to see or remove their data. Know in which tools it is stored, including interview notes and exports.',
  sourceIds: [],
} satisfies ComponentContent
