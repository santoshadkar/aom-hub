import type { ComponentContent } from '@/schema'

export default {
  componentId: 'engineering-excellence',
  orgId: 'service',
  execSummary: [
    'Service teams often work on client systems, under client rules, with whatever tools they are given. Quality then depends on luck unless the firm brings its own baseline.',
    'We recommend a small, portable set of engineering practices that every pod carries to each client, with the cost included in the price.',
    'Good engineering is also commercial protection: it lowers rework that nobody pays for and makes handover painless.',
  ],
  purpose:
    'Give every pod a dependable level of engineering quality on any client\'s technology, reduce unpaid rework, and leave the client with something that others can safely maintain.',
  designQuestions: [
    { question: 'Which practices will we insist on, even if the client does not ask for them?', whyItMatters: 'Practices that are optional are dropped first when time is short, and the firm carries the consequences.' },
    { question: 'Who pays for test automation and build improvements?', whyItMatters: 'If this is unclear, the pod does the work in secret or does not do it at all.' },
    { question: 'What can we do when the client controls the release pipeline?', whyItMatters: 'Many pods cannot release by themselves, but can still shorten everything that comes before.' },
    { question: 'Which knowledge and tools may we reuse for other clients?', whyItMatters: 'Reuse helps the firm, but code written for one client may legally belong to that client.' },
    { question: 'Could another team take over this system next month?', whyItMatters: 'Contracts end. A clean handover protects your reputation as well as the client.' },
  ],
  options: [
    {
      name: 'Adopt the client\'s practices',
      description: 'The pod follows the client\'s engineering standards and tools as they are.',
      pros: ['No discussion is needed at the start.', 'The result fits the client\'s landscape.'],
      cons: ['Weak client practices become your defects.', 'Pods learn little that helps elsewhere.'],
      bestWhen: 'The client\'s engineering is mature and well supported.',
    },
    {
      name: 'Portable baseline',
      description: 'The firm defines a short list of practices, with starter kits, that each pod adapts to the client\'s environment.',
      pros: ['Gives a common quality floor across accounts.', 'New engagements begin with working examples.'],
      cons: ['Needs people to maintain the kits.', 'Some clients will question the added effort.'],
      bestWhen: 'Pods work with similar technologies for many clients.',
    },
    {
      name: 'Firm-hosted engineering platform',
      description: 'Pods build and test on the firm\'s own platform and deliver finished packages to the client.',
      pros: ['The firm controls speed and tooling fully.', 'Allows shared investment across clients.'],
      cons: ['Client security teams may forbid it.', 'Problems appear late, when the package meets the real environment.'],
      bestWhen: 'The firm delivers complete products or runs the service itself.',
    },
  ],
  recommendedDefault: {
    choice: 'A portable baseline of about six practices, agreed with the client at the start and priced as part of the work.',
    why: 'It travels across very different clients and gives the firm a promise it can keep. Discussing it openly turns quality into a selling point and avoids a hidden cost.',
    changeIf: [
      'The client has a strong platform team: use its platform, and offer your baseline only where there are gaps.',
      'The system is old and has no tests: begin by protecting the riskiest behaviour, and not with full automation.',
      'The engagement is a brief experiment: apply only version control, review and basic security checks.',
    ],
  },
  steps: [
    { title: 'Choose the baseline', detail: 'For example: version control, peer review, automated build and tests, dependency and secret scanning, small changes, and a written record of design decisions.' },
    { title: 'Assess the client environment', detail: 'In the first week, check access, test environments, release steps and security rules. List what blocks the baseline.' },
    { title: 'Agree it as part of the offer', detail: 'Explain each practice through the problem it prevents, and show its cost openly in the estimate.' },
    { title: 'Build the starter kit', detail: 'Provide examples for the main technologies, free from any client\'s code or data.' },
    { title: 'Shorten the path to release', detail: 'Map each step between a finished change and its release. Improve your own steps first, then propose one change on the client side.' },
    { title: 'Prepare handover from the first day', detail: 'Keep setup steps, decisions and known problems in the repository. Test them by letting a new person start from scratch.' },
  ],
  inputs: [
    'Client engineering, security and release standards',
    'Contract terms on ownership of code and reuse',
    'Defect and rework history from earlier engagements',
    'Skills of the pod in testing and automation',
  ],
  outputs: [
    'Engineering baseline with a reason for each practice',
    'Starter kits that hold no client material',
    'Gap list for each client environment with proposals',
    'Handover pack that is kept current and tested',
  ],
  owner: {
    accountable: 'Head of Engineering, or the lead of the engineering competency',
    supportedBy: ['Pod engineers', 'Security specialist', 'Delivery leads', 'Commercial manager'],
    note: 'The competency lead owns the baseline. Each pod owns its use and may record a justified exception.',
  },
  templateIds: ['definition-of-ready-and-done', 'engineering-baseline'],
  example: {
    illustrative: true,
    title: 'A baseline meets an old payroll system',
    context: 'A pod takes over a payroll system for a cleaning company. There are no automated tests, and releases happen by hand on the last Sunday of the month.',
    body: [
      'The pod does not ask for a rebuild. It writes tests for the ten pay rules that caused most complaints, and scripts the release steps.',
      'The client\'s IT manager still presses the button but now follows a script that takes 20 minutes in place of an evening.',
      'When a second pod joins, its first change is live within a week, thanks to the setup notes. The client asks for the same approach on its rota system.',
    ],
  },
  antiPatterns: [
    { name: 'Quality as an optional extra', signal: 'The estimate has a separate line for testing, and procurement removes it.', response: 'Include quality in the price of each item, and never offer to leave it out.' },
    { name: 'Secret improvements', signal: 'Engineers repair the build at night because it was not in the plan.', response: 'Make the work visible with the delay it removes, and agree a steady share of capacity.' },
    { name: 'Borrowed code', signal: 'A clever module from one client appears in another client\'s repository.', response: 'Check ownership first. Rebuild general ideas as clean starter material with legal approval.' },
    { name: 'The hero who knows the system', signal: 'Releases wait for one engineer to return from leave.', response: 'Pair on the next three releases, and let the others run them from the notes.' },
  ],
  measures: [
    { name: 'Baseline in place', definition: 'Practices from the baseline that are working in each engagement, with agreed exceptions.', readingIt: 'Use it to decide where help is needed. Do not publish a league table of pods.' },
    { name: 'Defects found by the client', definition: 'Problems first noticed by the client or its users after delivery.', readingIt: 'Study the pattern of causes. A rise often follows pressure on dates.' },
    { name: 'Ready for release to released', definition: 'Time between a change being ready and its release in the client\'s environment.', readingIt: 'Much of this may belong to the client. Bring the longest step to the joint review.' },
  ],
  regulatedNote:
    'Client rules may require separation between the person who writes a change and the person who releases it. A pipeline with recorded peer review can often support this. Confirm it with the client\'s control owner.',
  sourceIds: [],
} satisfies ComponentContent
