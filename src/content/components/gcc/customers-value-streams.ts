import type { ComponentContent } from '@/schema'

export default {
  componentId: 'customers-value-streams',
  orgId: 'gcc',
  execSummary: [
    'A capability centre often knows its internal requesters well and the parent company\'s end customers hardly at all.',
    'We recommend mapping the parent company\'s value streams across all sites, marking where the centre sits in each, and moving towards complete slices.',
    'A published capability catalogue helps business units see what the centre can own, not just whom it can lend.',
  ],
  purpose:
    'Place the centre\'s work inside the value streams of the parent company, so that people see the end customer behind each request and both sites can choose which slices to transfer whole.',
  designQuestions: [
    { question: 'Which of the parent company\'s customers feel the effect of our work?', whyItMatters: 'People who can see the end customer make better choices when instructions are incomplete.' },
    { question: 'In which streams do we hold a complete slice, and in which only a step?', whyItMatters: 'This shows honestly where the centre owns value and where it only processes tickets.' },
    { question: 'Which waits come from distance, and which would exist in a single office?', whyItMatters: 'Moving people closer will not fix a wait that is caused by an approval rule.' },
    { question: 'How do business units learn what the centre can do?', whyItMatters: 'If they know it only through personal contacts, work follows friendships and not strengths.' },
    { question: 'Do several business units ask us for the same thing in different ways?', whyItMatters: 'Shared demand is an opening to offer one global service in place of several small ones.' },
  ],
  options: [
    {
      name: 'Align to business units',
      description: 'The centre is divided by the business units it serves, each with its own group and local lead.',
      pros: ['Every business unit has a familiar contact and a dedicated group.', 'Easy to fund from each unit\'s budget.'],
      cons: ['Repeats similar work in several groups.', 'Reflects the parent company\'s organisation chart, not its customers.'],
      bestWhen: 'Business units differ greatly in products, systems or regulation.',
    },
    {
      name: 'Align to global value streams',
      description: 'Groups follow end-to-end flows, such as order to delivery, which may cross several business units and sites.',
      pros: ['Connects local work with results for end customers.', 'Shows which transfers would remove the most handoffs.'],
      cons: ['The parent company must already recognise the stream.', 'Funding and reporting lines may point in other directions.'],
      bestWhen: 'The parent company is itself moving to value streams or a similar model.',
    },
    {
      name: 'Align to shared capabilities',
      description: 'The centre offers skills such as data engineering or automation as services to any business unit.',
      pros: ['Builds depth and a clear reputation.', 'Serves smaller units that could not fund a group of their own.'],
      cons: ['Distance from the customer remains.', 'Requests compete, so a fair intake process is essential.'],
      bestWhen: 'Demand is spread across many units and the skill is scarce in the company.',
    },
  ],
  recommendedDefault: {
    choice: 'Align most groups to global value streams, and offer a small number of shared capabilities through a published catalogue.',
    why: 'Following the parent company\'s streams gives local teams a line of sight to customers and shows clearly which slices to take on next. A few shared capabilities make scarce skills available without rebuilding functional silos.',
    changeIf: [
      'The parent company has not defined its value streams: map one yourselves with a willing business unit and use it as the example.',
      'Business units operate under separate regulators: align to the units first and share only low-risk capabilities.',
      'The centre is small: concentrate on one stream and avoid a catalogue until demand appears.',
    ],
  },
  steps: [
    { title: 'Pick a stream with a sponsor', detail: 'Choose a flow that matters to end customers and where the centre already performs several steps.' },
    { title: 'Map it across sites', detail: 'Hold the session with people from each location. Record the site, the active time and the wait for every step.' },
    { title: 'Mark ownership', detail: 'Colour each step by who decides, not by who performs it. The difference between the two is the ownership gap.' },
    { title: 'Bring the end customer closer', detail: 'Share recordings, complaints and usage data. Arrange for people at the centre to listen to customers directly where policy allows.' },
    { title: 'Select the next slice', detail: 'Look for neighbouring steps that could move together so that handoffs disappear and do not merely shift.' },
    { title: 'Publish the capability catalogue', detail: 'List each capability with its results, limits, contact route and the stage of ownership it has reached.' },
  ],
  inputs: [
    'Parent company value stream or process maps, if they exist',
    'Request history by business unit and by location',
    'Customer feedback held at headquarters or in regional markets',
    'Data transfer and privacy rules for each country involved',
  ],
  outputs: [
    'Cross-site value stream map with ownership marked',
    'Ranked list of slices that could move to the centre',
    'Capability catalogue for business units',
    'Customer exposure plan for teams at the centre',
  ],
  owner: {
    accountable: 'Global value stream owner',
    supportedBy: ['Tribe leads at the centre', 'Business unit representatives', 'Process owners', 'Data protection officer'],
    note: 'If the parent company has no value stream owners yet, ask the business unit sponsor to act as one for the first map.',
  },
  templateIds: ['value-stream-map'],
  example: {
    illustrative: true,
    title: 'Refund requests at a travel group',
    context: 'A travel group\'s centre handles refund checks. Travellers complain about delays, but the centre meets its daily target every day.',
    body: [
      'A joint map shows that a case crosses between sites five times. The centre checks documents quickly, then waits for headquarters to confirm exceptions.',
      'Most exceptions follow three simple patterns. Headquarters agrees that the centre can decide those and will review a sample each month.',
      'The next slice to move is the message to the traveller. The same squad would then own the case from claim to payment.',
    ],
    valueStream: {
      title: 'One refund case across two sites',
      description: 'Six steps that alternate between the centre and headquarters. Active work takes under four days, and waiting for the other site takes most of the time.',
      unit: 'working days',
      steps: [
        { name: 'Register the claim', owner: 'Headquarters', wait: 1, active: 0.5 },
        { name: 'Check the documents', owner: 'Centre', wait: 1, active: 1 },
        { name: 'Confirm the exception', owner: 'Headquarters', wait: 6, active: 0.5 },
        { name: 'Calculate the refund', owner: 'Centre', wait: 1.5, active: 0.5 },
        { name: 'Approve the payment', owner: 'Headquarters', wait: 4, active: 0.5 },
        { name: 'Send the payment', owner: 'Centre', wait: 1, active: 0.5 },
      ],
    },
  },
  antiPatterns: [
    { name: 'Green targets, unhappy customers', signal: 'Each site meets its own service target while the end-to-end time keeps growing.', response: 'Give both sites one shared measure that starts and ends with the customer.' },
    { name: 'The invisible customer', signal: 'Teams at the centre refer to headquarters as "the customer" and cannot describe who buys the product.', response: 'Include real customer stories in onboarding and in every quarterly review.' },
    { name: 'Moving a step, keeping the relay', signal: 'More tasks arrive at the centre, but each still returns to headquarters for approval.', response: 'Transfer neighbouring steps together with the right to decide.' },
    { name: 'A catalogue of job titles', signal: 'The brochure lists the number of developers by technology.', response: 'Describe the results each group can own, with one example of work already done.' },
  ],
  measures: [
    { name: 'End-to-end time for the customer', definition: 'Time from the customer\'s request to its completion, across all sites and functions.', readingIt: 'Report it jointly. A site-level time can fall while this one rises.' },
    { name: 'Slices held whole', definition: 'Number of value stream slices for which the centre performs and decides every step.', readingIt: 'This should grow slowly and stay grown. A slice that slips back deserves a review.' },
    { name: 'Repeat demand', definition: 'Business units that return to a capability in the catalogue after using it once.', readingIt: 'Returning units show trust. If a unit does not return, ask why before promoting the service further.' },
  ],
  regulatedNote:
    'Check where customer data may be viewed, stored and processed before you move a step between countries. A slice that looks simple on the map may include restricted data.',
  sourceIds: [],
} satisfies ComponentContent
