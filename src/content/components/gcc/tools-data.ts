import type { ComponentContent } from '@/schema'

export default {
  componentId: 'tools-data',
  orgId: 'gcc',
  execSummary: [
    'Trackers multiply between sites: an official tool for headquarters, a spreadsheet for the centre and a chat group for what is really going on.',
    'We recommend one global toolset with one workflow standard, the same access at every site and a clear owner for each important data set.',
    'If the centre keeps its own list, find out what the global tool fails to give it. The list is a symptom.',
  ],
  purpose:
    'Let people at every site see and change the same facts about work, products and customers, so that no location depends on another for information.',
  designQuestions: [
    { question: 'Which lists exist only at one site?', whyItMatters: 'Each private list marks a need that the shared tool does not serve, or a fear of being watched.' },
    { question: 'Who can change the workflow of the global tool, and how long does it take?', whyItMatters: 'If the centre must wait months for a field, it will build its own solution.' },
    { question: 'Can people at the centre see customer and usage data for the slice they own?', whyItMatters: 'Ownership without data is guesswork. Some limits are legal, others are only habit.' },
    { question: 'Do states and terms mean the same at both sites?', whyItMatters: '"Done" and "blocked" often differ, and every joint report inherits the confusion.' },
    { question: 'Who owns the quality of each shared data set?', whyItMatters: 'When a number is wrong, two sites can lose a week on finding out whose task it is.' },
  ],
  options: [
    {
      name: 'Local tools with reports upwards',
      description: 'The centre works in its own tools and sends regular reports to headquarters.',
      pros: ['Suits local needs and habits.', 'Independent of group IT queues.'],
      cons: ['Headquarters sees only what is reported.', 'Transfers and joint work become laborious.'],
      bestWhen: 'The centre runs a separate service that few others touch.',
    },
    {
      name: 'One global toolset, centrally run',
      description: 'A team at headquarters selects, configures and controls the tools for all sites.',
      pros: ['Consistent data across the group.', 'Better licence terms and support.'],
      cons: ['Local needs wait in a distant queue.', 'The configuration reflects one site\'s way of working.'],
      bestWhen: 'The group is just beginning to bring its tools together.',
    },
    {
      name: 'One global toolset, shared stewardship',
      description: 'All sites use the same tools. A small group with members from each site decides on standards and changes.',
      pros: ['Common data and a fair voice for each location.', 'Configuration improves with real use.'],
      cons: ['Needs a clear way to settle disagreements.', 'Stewards need time beside their main work.'],
      bestWhen: 'Squads at the centre own slices, and joint reporting matters.',
    },
  ],
  recommendedDefault: {
    choice: 'One global toolset with shared stewardship, one workflow standard with little room for variation, and access to data according to role at every site.',
    why: 'Shared tools remove a whole class of questions between sites. Stewardship from several locations keeps the standard useful, so that private lists lose their purpose.',
    changeIf: [
      'Law restricts access to some data from abroad: provide masked or combined data, and document the reason.',
      'Business units use different tools: agree a common model and shared reports first, and replace tools later.',
      'The centre provides services to outside customers: keep that work in a separate, protected space.',
    ],
  },
  steps: [
    { title: 'Collect the shadow lists', detail: 'Invite people to show their private trackers without fear. Note the need behind each one.' },
    { title: 'Agree one workflow', detail: 'Use the smallest set of states that works for squads, tribes and the portfolio. Define each in a sentence.' },
    { title: 'Agree the work item hierarchy', detail: 'Use the same levels in the global tool at every site, from company goal to daily task. Decide who may create, change and close each level.' },
    { title: 'Compare access', detail: 'For each role, list the tools and data available at every site. Explain or remove each difference.' },
    { title: 'Appoint stewards', detail: 'Choose people from at least two sites, and publish how changes are requested and decided.' },
    { title: 'Name data owners', detail: 'For each important data set, record an owner, a definition, permitted uses and the countries in which it may be read.' },
    { title: 'Retire the lists', detail: 'Once the need is met, archive private trackers one at a time. Do not begin with a prohibition.' },
    { title: 'Make reports self-service', detail: 'Give leaders at headquarters direct views, and end requests for special reports.' },
  ],
  referenceTables: [
    {
      title: 'Workflow standard',
      caption: 'A recommended set of states with the same meaning at every site',
      columns: ['State', 'It means', 'What must be visible'],
      rows: [
        ['Proposed', 'Somebody has asked, and no promise has been made', 'Requesting unit and expected value'],
        ['Ready', 'Clear enough to start, with no open question to another site', 'Business contact for questions'],
        ['In progress', 'A squad is working on it now', 'Start date and squad'],
        ['Waiting for a decision', 'Stopped until a named person answers', 'Name, site and date of the question'],
        ['Released', 'In use by customers or a business unit', 'Release date'],
        ['Confirmed', 'The business unit has checked the result', 'What changed, in the words of the unit'],
      ],
    },
    {
      title: 'Work item hierarchy',
      caption: 'Recommended levels for Jira or a similar tool, with the same meaning at every site',
      columns: ['Level', 'What it holds', 'Who owns it, wherever they sit'],
      rows: [
        ['Company objective', 'A result that the parent company wants this year', 'Global value stream owner'],
        ['Initiative', 'A significant piece of work that is ranked in the joint portfolio', 'Portfolio lead'],
        ['Epic', 'A useful step for one business unit, finished within a quarter', 'Product Owner of the slice'],
        ['Story or task', 'Work that one squad finishes within a cycle', 'Squad'],
        ['Incident', 'A problem in live service, with the affected region', 'Squad on call'],
      ],
    },
  ],
  inputs: [
    'Inventory of global, local and private tools',
    'Access rights by role and location',
    'Data classification and cross-border rules of the group',
    'Definitions used in present joint reports',
  ],
  outputs: [
    'Global toolset with stewards from several sites',
    'Common workflow with definitions',
    'Access model by role, with documented exceptions',
    'Register of data owners and permitted locations',
    'Work item hierarchy used at every site',
  ],
  owner: {
    accountable: 'Group Chief Information Officer or equivalent',
    supportedBy: ['Tool stewards from each site', 'Data protection officer', 'Tribe leads', 'Portfolio lead'],
    note: 'Name one steward at the centre with the right to change the configuration, and not only to ask for changes.',
  },
  templateIds: ['tool-data-map'],
  example: {
    illustrative: true,
    title: 'Eleven spreadsheets',
    context: 'A bicycle maker\'s centre has a global work tool and also 11 spreadsheets. Headquarters finds this out when two reports differ.',
    body: [
      'Nobody is blamed. The stewards ask what each sheet is for. Four track questions that wait for headquarters, since the tool has no such state.',
      'The state "Waiting for a decision" is added within a week, by a steward at the centre. The sheet owners delete their files themselves.',
      'Three sheets hold data about warranty claims that the squad could not see in the global system. Access with masked customer names solves this, after a check by the data protection officer.',
    ],
  },
  antiPatterns: [
    { name: 'Tool police', signal: 'Audits look for forbidden spreadsheets, and people learn to hide them better.', response: 'Ask what the sheet does that the tool does not. Repair the tool first.' },
    { name: 'Reports on request', signal: 'Someone at the centre spends every Monday building slides from data that headquarters could open directly.', response: 'Provide a live view, and show the requesters how to use it.' },
    { name: 'Global template, local fiction', signal: 'Mandatory fields are filled with the same value every time.', response: 'Remove fields that nobody uses for a decision.' },
    { name: 'Read-only partners', signal: 'The centre may look at the backlog, but only headquarters may change it.', response: 'Give rights according to role. A Product Owner needs to order the backlog, wherever they sit.' },
  ],
  measures: [
    { name: 'Private trackers still needed', definition: 'Lists outside the shared tools that a squad needs in order to work.', readingIt: 'Each one is a request for improvement. The trend matters more than the number.' },
    { name: 'Access differences by site', definition: 'Roles with different tools or data depending on location, without a documented reason.', readingIt: 'Review it with security each quarter, and remove the oldest difference first.' },
    { name: 'Time to change the standard', definition: 'Days from a proposal by any site to a decision by the stewards.', readingIt: 'If it grows long, private lists will return.' },
  ],
  regulatedNote:
    'Some supervisors require records to stay in a particular country or to remain available for a fixed period. Ask group compliance to review the toolset before you merge systems.',
  sourceIds: [],
} satisfies ComponentContent
