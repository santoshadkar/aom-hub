import type { Roadmap } from '@/schema'

export default {
  orgId: 'service',
  title: 'Transformation roadmap for a service firm',
  execSummary: [
    'Change one account at a time, together with its client. The contract, and not the calendar, usually decides when an account is ready.',
    'Two accounts that can show better results will persuade more clients and colleagues than a programme for the whole firm.',
  ],
  phases: [
    {
      id: 'discover',
      name: 'Discover',
      purpose: 'Understand how work and money flow today in a few accounts, and find clients who want to try something new.',
      weeks: 6,
      entry: [
        'The Managing Director or business unit head asks for the change and gives it time.',
        'Two or three account leads are willing to open their accounts to an honest look.',
      ],
      activities: [
        'Interview pods, sales staff and clients about delays, rework and trust.',
        'Walk one real request through each account, from the client\'s idea to its use.',
        'Read the contracts, and mark the terms that make learning expensive.',
        'Complete the maturity assessment for each account, with the client where possible.',
        'Choose two accounts for the pilot by willingness, visibility and contract dates.',
      ],
      roles: [
        { role: 'Business unit head', does: 'Sponsors the work and speaks with the first clients.' },
        { role: 'Account lead', does: 'Opens doors at the client and shares the commercial facts.' },
        { role: 'Agile coach', does: 'Leads the interviews and presents the findings without blame.' },
      ],
      deliverables: [
        'Map of the flow of work for each account',
        'Assessment results with the three largest gaps',
        'List of contract terms to change, with renewal dates',
      ],
      exit: [
        'Two clients have agreed to take part.',
        'The sponsor and account leads agree on the main problems.',
        'The starting values of a few measures are recorded.',
      ],
      risks: [
        { risk: 'People fear that the review will be used to judge them.', response: 'Report themes and never names, and share the findings with the pods first.' },
        { risk: 'The client sees this as a sales campaign.', response: 'Begin with their complaints, and offer to change something on your own side.' },
      ],
    },
    {
      id: 'design',
      name: 'Design',
      purpose: 'Agree with each pilot client how pod, decisions, contract and cadence will work.',
      weeks: 6,
      entry: [
        'Pilot accounts are chosen, and their largest gaps are known.',
        'A client sponsor is named for each pilot.',
      ],
      activities: [
        'Design one complete pod for each pilot account.',
        'Write the limits for client Product Owner, proxy and delivery lead.',
        'Prepare a contract change that allows similar work to be exchanged.',
        'Agree the cadence, the Definition of Done and a small scorecard.',
        'Settle the engineering baseline and the rules for using AI.',
      ],
      roles: [
        { role: 'Delivery lead', does: 'Designs the pod and the working model with its members.' },
        { role: 'Client Product Owner', does: 'Agrees decisions, reviews and acceptance.' },
        { role: 'Commercial Director', does: 'Approves new contract terms and pricing.' },
        { role: 'Legal counsel', does: 'Checks the changes to the statement of work.' },
      ],
      deliverables: [
        'Team charter and RACI for each pilot',
        'Contract supplement, or a written trial agreement',
        'Scorecard with definitions and starting values',
      ],
      exit: [
        'Client and firm have signed the trial terms.',
        'Pod members are assigned fully and know the goal.',
        'Reviews for the first quarter are in the client\'s calendar.',
      ],
      risks: [
        { risk: 'Procurement refuses any change to the contract.', response: 'Run the trial within the present terms, and record what they cost both sides.' },
        { risk: 'The pod is designed without its members.', response: 'Hold the design session with them, and let them change the first draft.' },
      ],
    },
    {
      id: 'pilot',
      name: 'Pilot',
      purpose: 'Prove the model with real work in two accounts, and adjust it before others follow.',
      weeks: 16,
      entry: [
        'Pods are complete, and trial terms are in force.',
        'Account leaders have agreed not to move pod members during the pilot.',
      ],
      activities: [
        'Work in short cycles, with a joint review at the end of each.',
        'Look at the scorecard with the client every month.',
        'Remove one obstacle on each side in every cycle.',
        'Coach account leaders on early warnings and on protecting the pod.',
        'Collect stories and figures, including what did not work.',
      ],
      roles: [
        { role: 'Pod members', does: 'Deliver, improve and say openly what is difficult.' },
        { role: 'Scrum Master', does: 'Helps pod and client to work well together.' },
        { role: 'Account lead', does: 'Keeps the client sponsor involved and protects the pod.' },
        { role: 'Agile coach', does: 'Supports both accounts and connects their lessons.' },
      ],
      deliverables: [
        'Working results that client users have tried',
        'Monthly scorecard with a record of decisions',
        'Improved versions of the charter, contract terms and baseline',
      ],
      exit: [
        'Both clients want to continue on these terms.',
        'Client satisfaction and flow have improved against the starting values.',
        'Margin is within the limits agreed at the start.',
        'The pods recommend the model to colleagues.',
      ],
      risks: [
        { risk: 'A larger client demands people from the pilot pod.', response: 'Take the request to the sponsor, who agreed beforehand to refuse it.' },
        { risk: 'Early success depends on exceptional people.', response: 'Include an ordinary pod in the second account, and compare what each one needed.' },
      ],
    },
    {
      id: 'scale',
      name: 'Scale',
      purpose: 'Extend the model to further accounts in waves, following contract renewals and the readiness of clients.',
      weeks: 36,
      entry: [
        'The pilots have met their exit criteria.',
        'Sales leaders agree to offer the new terms to suitable clients.',
      ],
      activities: [
        'Order the remaining accounts by renewal date, client readiness and need.',
        'Start each wave with the client readiness check and an adapted charter.',
        'Train account leaders through visits to the pilot accounts.',
        'Change career criteria, capacity planning and the standard contract.',
        'Set up competency pools and communities of practice.',
      ],
      roles: [
        { role: 'Head of Delivery', does: 'Leads the waves and decides on their order.' },
        { role: 'Head of Sales', does: 'Offers the new terms, and stops deals that would break pods.' },
        { role: 'Head of People', does: 'Changes careers, rewards and learning time.' },
        { role: 'Competency lead', does: 'Keeps standards and skills strong across accounts.' },
      ],
      deliverables: [
        'Plan of waves with entry conditions for each account',
        'Standard contract terms and client readiness check',
        'New career criteria and capacity board',
      ],
      exit: [
        'Most suitable accounts work in lasting pods.',
        'New deals use the new terms as the normal offer.',
        'Pods stay together when contracts end.',
        'Delivery leaders run the next waves without the coach.',
      ],
      risks: [
        { risk: 'Accounts copy the meetings and leave the contract unchanged.', response: 'Let an account join a wave only when its terms allow learning.' },
        { risk: 'Too many accounts start at once.', response: 'Limit the number of starts by the coaching time that is truly available.' },
      ],
    },
    {
      id: 'sustain',
      name: 'Sustain',
      purpose: 'Make improvement a habit of the firm, so that the model stays useful when leaders, clients and markets change.',
      weeks: 12,
      entry: [
        'Account leaders run the model without outside help.',
        'Common measures exist for all accounts in the model.',
      ],
      activities: [
        'Repeat the maturity assessment twice a year, and choose one theme for the firm.',
        'Review contract terms after each renewal.',
        'Rotate people between accounts by choice, and refresh the baseline.',
        'Close meetings, reports and rules that no longer help.',
      ],
      roles: [
        { role: 'Business unit head', does: 'Keeps the topic on the agenda, and leads by example.' },
        { role: 'Head of Delivery', does: 'Owns the common model and its changes.' },
        { role: 'Community leads', does: 'Share lessons between accounts without client secrets.' },
      ],
      deliverables: [
        'Half-yearly assessment with one improvement theme',
        'Updated contract terms, baseline and templates',
        'Record of what was simplified or removed',
      ],
      exit: [
        'Improvements continue for two quarters without a programme.',
        'New leaders are introduced to the model by their peers.',
        'Clients mention the way of working as a reason to stay.',
      ],
      risks: [
        { risk: 'Attention fades after a change of leadership.', response: 'Include the model in the handover of each senior role.' },
        { risk: 'Old habits return in a weak quarter.', response: 'Watch unplanned moves out of pods, and react to the first one.' },
      ],
    },
  ],
  notes: [
    'Waves usually follow contract renewals. Enter the durations that fit your real renewal dates.',
    'A pilot that fails its exit criteria has done its job. Learn from it, adjust the design and try again on a small scale.',
  ],
} satisfies Roadmap
