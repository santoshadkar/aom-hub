import type { ComponentContent } from '@/schema'

export default {
  componentId: 'organisation-team-design',
  orgId: 'product',
  execSummary: [
    'As a product company grows, teams that began independent start to queue behind each other. The cause is usually shared code and unclear boundaries, not a lack of effort.',
    'We recommend lasting product teams, each owning a customer problem and the software behind it, with a small platform group that is run as an internal product.',
    'Expect to redraw boundaries as the product changes. Architecture and team structure have to move together, or one will undo the other.',
  ],
  purpose:
    'Give each team a customer problem it can understand, improve and support by itself, so that the company can add teams without adding queues, and discovery and delivery stay in the same hands.',
  designQuestions: [
    { question: 'Which customer problem or journey does each team own, and how will it know that things improved?', whyItMatters: 'A team that owns an outcome can drop a weak idea. A team that owns a feature list cannot.' },
    { question: 'Does the software split along the same lines as the teams?', whyItMatters: 'If two teams must change the same code for most releases, they are one team with two meetings.' },
    { question: 'Is any team carrying more product area, technology and support than it can keep in its head?', whyItMatters: 'Too much cognitive load shows up as slow changes and fear of touching older parts.' },
    { question: 'What do several teams rebuild that a platform could offer once?', whyItMatters: 'Repeated effort is good evidence of demand. A platform built without it tends to be ignored.' },
    { question: 'Who does discovery, and are engineers part of it?', whyItMatters: 'When discovery sits in another group, delivery teams receive answers without the reasoning behind them.' },
    { question: 'How will boundaries change when a product area is paused or a new bet is funded?', whyItMatters: 'A planned way to reshape teams prevents a disruptive company-wide reorganisation later.' },
  ],
  options: [
    {
      name: 'Teams by customer journey',
      description: 'Each team owns a stage or problem in the customer\'s experience, such as getting started or paying, across web, mobile and back end.',
      pros: ['Links team goals directly to activation, retention or another customer outcome.', 'One team can test an idea from the interface to the data.'],
      cons: ['Shared screens and services need clear stewardship.', 'Requires broad engineering skills in every team.'],
      bestWhen: 'The product has clear journeys, and growth depends on improving them continuously.',
    },
    {
      name: 'Teams by product or module',
      description: 'Each team owns a product or a distinct module that customers would recognise by name.',
      pros: ['Easy for customers, sales and support to understand.', 'Module boundaries often match the architecture already.'],
      cons: ['Improvements that span modules can fall between teams.', 'A mature module may keep a full team after its need has shrunk.'],
      bestWhen: 'The company sells several products, or modules with separate buyers.',
    },
    {
      name: 'Teams by customer segment',
      description: 'Teams focus on a type of customer, such as small businesses or large enterprises, and adapt the common product for them.',
      pros: ['Builds deep understanding of what each segment values.', 'Supports different release and support expectations.'],
      cons: ['Teams may build similar features twice for different segments.', 'The shared core needs strong ownership to avoid forks.'],
      bestWhen: 'Segments have clearly different needs, buying routes and willingness to pay.',
    },
    {
      name: 'Component teams',
      description: 'Teams own technical layers such as mobile, services or database, and a feature needs several of them.',
      pros: ['Concentrates deep technical skill in one place.', 'Can protect a fragile system during a rebuild.'],
      cons: ['Nearly every customer change needs coordination.', 'No team can say whether a customer result is its own.'],
      bestWhen: 'A part is so specialised that few people can work on it safely. Keep it to that part only.',
    },
  ],
  recommendedDefault: {
    choice: 'Lasting teams organised by customer journey, each with product, design and engineering skills, plus one platform group that starts small and serves needs the teams have already shown.',
    why: 'It keeps learning and building together, so a team can move from evidence to release without a handover. The platform group reduces cognitive load without becoming a gate.',
    changeIf: [
      'You sell separate products to separate buyers: organise by product first, then by journey within the larger ones.',
      'There is one product and only a few engineers: stay as one or two teams and postpone the platform group.',
      'The codebase cannot yet be changed independently: pair the new boundaries with a funded plan to separate the software.',
    ],
  },
  steps: [
    { title: 'List customer journeys and results', detail: 'Write down the main things customers try to do and the measure that shows each is going well.' },
    { title: 'Find where changes collide', detail: 'Review recent releases and note which teams had to coordinate, which code was shared and who waited.' },
    { title: 'Ask teams about their load', detail: 'In a short conversation, let each team describe the areas, tools and support it carries, and what it avoids changing.' },
    { title: 'Sketch boundaries with architects', detail: 'Place team boundaries where both the customer problem and the software can be separated at a sensible cost.' },
    { title: 'Staff for discovery and delivery', detail: 'Give each team product, design and engineering skills, and let the people who build also hear from customers.' },
    { title: 'Define the first platform service', detail: 'Choose one repeated need, name a product manager for it and publish how teams can use it without a meeting.' },
    { title: 'Name the interaction for every dependency', detail: 'Label each one as collaboration, X-as-a-Service or facilitating. Give every collaboration an end date.' },
    { title: 'Review boundaries on a rhythm', detail: 'Twice a year, or after a major product bet, look at load and waiting time and move the boundary that hurts most.' },
  ],
  inputs: [
    'Customer journey map and the current product outcome measures',
    'System map showing shared code, shared data and release dependencies',
    'Team conversations about cognitive load and on-call effort',
    'Product strategy, including the bets that may start or stop',
  ],
  outputs: [
    'Team map with a customer problem and outcome measure for each team',
    'Team API for the platform group and for any team that others rely on',
    'Architecture changes needed to support the boundaries, with funding',
    'List of current collaborations, each with a purpose and an end date',
  ],
  owner: {
    accountable: 'Chief Product Officer and Chief Technology Officer, with one named as the final decision maker',
    supportedBy: ['Product directors', 'Engineering managers', 'Design lead', 'Platform product manager'],
    note: 'Product and technology leaders must design this together, because a boundary that ignores either customers or code will fail.',
  },
  templateIds: ['team-charter', 'team-api'],
  example: {
    illustrative: true,
    title: 'A scheduling app outgrows its original teams',
    context: 'A company with a scheduling app for clinics has 45 people in product and engineering. A front-end team, a back-end team and a mobile team must all take part in most releases.',
    body: [
      'The company forms three journey teams: getting started, daily scheduling, and billing. Each one covers all the layers that its journey needs.',
      'The route optimisation engine relies on specialist mathematics, so it stays with a small complicated-subsystem team that offers it through a stable interface.',
      'Two engineers and a product manager start the platform group with one service, automated releases, because all three teams had built their own version.',
    ],
    diagram: {
      title: 'Journey teams with a small platform group',
      description: 'Customers work in collaboration with the getting started, scheduling and billing teams through discovery. The optimisation team provides a service to the scheduling team. The platform group provides a service to all three journey teams.',
      layers: [
        { label: 'Users and buyers', nodes: [{ id: 'customers', name: 'Clinics in discovery', kind: 'outside' }] },
        { label: 'Journey teams', nodes: [
          { id: 'start', name: 'Getting started', kind: 'stream-aligned' },
          { id: 'scheduling', name: 'Daily scheduling', kind: 'stream-aligned' },
          { id: 'billing', name: 'Billing', kind: 'stream-aligned' },
        ] },
        { label: 'Internal services', nodes: [
          { id: 'platform', name: 'Platform group', kind: 'platform' },
          { id: 'optimisation', name: 'Optimisation team', kind: 'complicated-subsystem' },
        ] },
      ],
      links: [
        { from: 'customers', to: 'start', mode: 'collaboration' },
        { from: 'customers', to: 'scheduling', mode: 'collaboration' },
        { from: 'customers', to: 'billing', mode: 'collaboration' },
        { from: 'platform', to: 'start', mode: 'x-as-a-service' },
        { from: 'platform', to: 'scheduling', mode: 'x-as-a-service' },
        { from: 'platform', to: 'billing', mode: 'x-as-a-service' },
        { from: 'optimisation', to: 'scheduling', mode: 'x-as-a-service' },
      ],
    },
  },
  antiPatterns: [
    { name: 'The feature factory', signal: 'Teams are praised for shipping, and nobody checks whether customers used the result.', response: 'Give each team an outcome measure and make reviewing it part of deciding what comes next.' },
    { name: 'Platform by decree', signal: 'Teams are ordered to adopt a platform that is slower than what they already use.', response: 'Treat product teams as customers of the platform, and let real adoption guide what it builds.' },
    { name: 'A separate discovery department', signal: 'Researchers and designers hand finished concepts to engineers, who first hear of them at sprint planning.', response: 'Place those skills in the product teams and have engineers join customer conversations regularly.' },
    { name: 'New chart, old code', signal: 'Teams were renamed around journeys, but releases still need everyone on the same evening.', response: 'Fund the work that separates the software, starting with the area that causes most collisions.' },
    { name: 'Copying a famous model', signal: 'Squads, tribes and chapters appear because a well-known company used the words.', response: 'Start from your own customer problems and constraints. Borrow a pattern only when you can say what it solves here.' },
  ],
  measures: [
    { name: 'Changes released by one team', definition: 'Portion of releases that needed no work or approval from any other product team.', readingIt: 'This is the clearest sign that boundaries work. If it falls, look for newly shared code.' },
    { name: 'Outcome coverage', definition: 'Number of teams with a customer outcome measure that they reviewed during the last quarter.', readingIt: 'A missing measure often means that the team owns a component and not a problem.' },
    { name: 'Perceived cognitive load', definition: 'Each team\'s own view of whether its scope is manageable, gathered with the same few questions each time.', readingIt: 'Follow each team\'s trend and discuss it with them. Never use it to rank teams.' },
    { name: 'Voluntary platform use', definition: 'How many teams choose a platform service when they are free to use an alternative.', readingIt: 'Low use is feedback about the service. Ask what teams use in its place and why.' },
  ],
  regulatedNote:
    'If the product handles health, payment or other regulated data, consider a dedicated team for the sensitive part so that fewer teams fall within the scope of an audit.',
  sourceIds: ['team-topologies-key-concepts', 'team-topologies-book-2e'],
} satisfies ComponentContent
