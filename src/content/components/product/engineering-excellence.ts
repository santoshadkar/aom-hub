import type { ComponentContent } from '@/schema'

export default {
  componentId: 'engineering-excellence',
  orgId: 'product',
  execSummary: [
    'For a product company, the cost of making a change decides how many ideas it can afford to test. Engineering health is therefore a growth topic.',
    'We recommend small changes released continuously, features hidden behind switches until they are ready, and architecture that lets each team release alone.',
    'Treat technical debt like any other debt: know what you owe, what it costs and which part to repay first.',
  ],
  purpose:
    'Keep the cost and risk of change low as the product grows, so that teams can test ideas quickly, customers seldom notice failures, and the software supports the boundaries between teams.',
  designQuestions: [
    { question: 'How large is a typical change, and why is it not half that size?', whyItMatters: 'Small changes are easier to review, test, release and undo. The obstacles to them are worth knowing.' },
    { question: 'Can we release code without showing it to every customer?', whyItMatters: 'Separating release from launch makes both calmer and allows testing with a few users.' },
    { question: 'Which part of the codebase do people avoid?', whyItMatters: 'Fear shows where debt costs most, more reliably than any automatic report.' },
    { question: 'How would we know that customers have a problem before they tell us?', whyItMatters: 'Fast release without good observation only delivers problems faster.' },
    { question: 'Which decisions will be hard to change in two years?', whyItMatters: 'Data models, core platforms and public interfaces deserve more care than most code.' },
  ],
  options: [
    {
      name: 'Scheduled releases',
      description: 'Changes are collected and released together every few weeks after a testing period.',
      pros: ['Gives support and marketing predictable dates.', 'Works with limited automation.'],
      cons: ['Large bundles make faults hard to find.', 'A missed date pushes ideas back by weeks.'],
      bestWhen: 'Customers install the software themselves or must approve each version.',
    },
    {
      name: 'Continuous delivery with switches',
      description: 'Each small change passes automated checks and can go live at any time. Feature switches control who sees it.',
      pros: ['Problems are small and quick to reverse.', 'Supports gradual launches and experiments.'],
      cons: ['Requires reliable tests and monitoring.', 'Old switches create confusion if nobody removes them.'],
      bestWhen: 'The company runs the product itself, as with most online services.',
    },
    {
      name: 'Rebuild in a new architecture',
      description: 'A new platform is built beside the old one, and customers move across later.',
      pros: ['Allows a clean design for known needs.', 'Can attract engineers who like new technology.'],
      cons: ['Value arrives late and the old product stands still.', 'Many hidden rules of the old system are forgotten.'],
      bestWhen: 'The old platform truly cannot continue, and even then in slices that replace it step by step.',
    },
  ],
  recommendedDefault: {
    choice: 'Continuous delivery with feature switches, a modular architecture that follows team boundaries, and steady repayment of the most expensive debt.',
    why: 'It makes change ordinary. Teams can try more ideas at lower risk, and the architecture improves along the way without a long pause for a rebuild.',
    changeIf: [
      'You ship to app stores or to customers\' own servers: automate everything up to that point and use switches to separate launch from release.',
      'The team is very small: keep one well-structured application, and avoid many separate services.',
      'A failure could harm people: add stronger verification to that part, while the rest keeps its pace.',
    ],
  },
  steps: [
    { title: 'See where you stand', detail: 'Measure DORA\'s five delivery metrics for one service and talk through what holds each of them back.' },
    { title: 'Make the main tests trustworthy', detail: 'Repair or delete tests that fail at random. A small set that people believe is worth more than a large one they ignore.' },
    { title: 'Reduce the size of changes', detail: 'Agree on small reviews within the same day, and merge to the main line at least daily.' },
    { title: 'Separate release from launch', detail: 'Introduce feature switches with an owner and an expiry date. Launch to a few customers first.' },
    { title: 'Build security into the pipeline', detail: 'Scan dependencies, secrets and code on each change, and agree how fast each level of finding is repaired.' },
    { title: 'Observe from the customer\'s side', detail: 'Monitor the main journeys, not only the servers. Alert the team that can act.' },
    { title: 'Repay debt by cost', detail: 'List the areas that slow teams most, and give the worst one a goal, an owner and capacity each quarter.' },
  ],
  inputs: [
    'Delivery data from version control and release tools',
    'Incidents, near misses and customer complaints',
    'Architecture overview and team boundaries',
    'Areas of the code that engineers find risky',
  ],
  outputs: [
    'Release pipeline that any team can use without help',
    'Rules for feature switches, including their removal',
    'Debt list ranked by the delay it causes',
    'Monitoring of the main customer journeys',
  ],
  owner: {
    accountable: 'Chief Technology Officer',
    supportedBy: ['Engineering leads', 'Platform group', 'Security lead', 'Product managers'],
    note: 'The CTO sets the bar and secures capacity. Every team is responsible for the health of the code it owns.',
  },
  templateIds: ['engineering-baseline', 'definition-of-ready-and-done'],
  example: {
    illustrative: true,
    title: 'A floor plan app stops holding its breath',
    context: 'A floor plan app for estate agents releases every six weeks. Each release takes a weekend, and the week after is spent on repairs.',
    body: [
      'One team begins with the export feature. It cuts changes to less than a day of work and removes 60 tests that failed at random.',
      'New export formats go live behind a switch, first for five friendly agencies. A fault in one format is switched off in minutes, before most customers see it.',
      'Other teams ask for the same tools, so the platform group turns them into a service. Release weekends end within two quarters, starting with the web product.',
    ],
  },
  antiPatterns: [
    { name: 'The great rebuild', signal: 'A new platform has been nearly ready for a year, while customers wait for small repairs.', response: 'Replace one valuable slice at a time, and put each into use before starting the next.' },
    { name: 'Microservices for a small company', signal: 'Ten engineers look after 40 services and spend their days on connections.', response: 'Merge services that always change together, and split only where a team boundary needs it.' },
    { name: 'Test coverage as a target', signal: 'Coverage rises, but the same kinds of fault still reach customers.', response: 'Look at which faults escaped, and write tests for those behaviours.' },
    { name: 'Eternal switches', signal: 'Nobody knows which of the hundreds of feature switches are still in use.', response: 'Give each switch an expiry date, and remove one old switch for every new one.' },
  ],
  measures: [
    { name: 'DORA\'s five delivery metrics', definition: 'Change lead time, deployment frequency, failed deployment recovery time, change fail rate and deployment rework rate.', readingIt: 'Read them together for one application over time. Do not turn any of them into a target.' },
    { name: 'Size of change', definition: 'Typical number of lines or files in a merged change.', readingIt: 'A useful early signal. If it grows, reviews become slower and faults harder to locate.' },
    { name: 'Time lost to known debt', definition: 'Engineers\' own estimate of time lost to the main debt areas during a month.', readingIt: 'Rough figures are enough to choose what to repair. Ask the same question every time.' },
  ],
  regulatedNote:
    'If customers or regulators ask for evidence of change control, export it from the pipeline: who changed what, who reviewed it and which checks passed.',
  sourceIds: ['dora-metrics'],
} satisfies ComponentContent
