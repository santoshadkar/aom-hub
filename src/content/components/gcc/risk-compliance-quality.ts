import type { ComponentContent } from '@/schema'

export default {
  componentId: 'risk-compliance-quality',
  orgId: 'gcc',
  execSummary: [
    'A centre is often checked twice: once by group functions and once by local ones. Meanwhile, questions about data crossing borders stay unanswered until late in a project.',
    'We recommend that each group control is met once, with automatic evidence that both sites accept, and that rules on cross-border data are designed into each slice before it is transferred.',
    'Good control is an argument for ownership. A centre that can prove its quality will be trusted with more.',
  ],
  purpose:
    'Meet the requirements of the group and of local law with a single set of controls, and use dependable evidence to support the transfer of ownership to the centre.',
  designQuestions: [
    { question: 'Which controls are performed at both sites, and does the second one add anything?', whyItMatters: 'Double checks cost time, and each side may assume that the other has looked carefully.' },
    { question: 'Which data does this slice need from another country, and on what legal basis?', whyItMatters: 'A late answer can stop a transfer after months of preparation.' },
    { question: 'Is the centre a supplier, a branch or a sister company in legal terms?', whyItMatters: 'The answer changes contracts, tax treatment and data duties. Specialists must settle it.' },
    { question: 'Who accepts a risk when a squad at the centre finds one?', whyItMatters: 'Without a named person, the risk is reported upwards and then quietly forgotten.' },
    { question: 'Could another site continue the service if this city were cut off?', whyItMatters: 'Growing ownership concentrates knowledge and turns the centre into a critical location.' },
  ],
  options: [
    {
      name: 'Headquarters checks everything',
      description: 'Group risk and quality teams review work from the centre before it can go live.',
      pros: ['Familiar to regulators and auditors.', 'Reviewers are clearly independent of the squads.'],
      cons: ['Adds days to every release.', 'Signals that the centre is not trusted.'],
      bestWhen: 'A slice is new at the centre and carries serious risk, for a fixed period.',
    },
    {
      name: 'Local risk function',
      description: 'The centre builds its own risk, quality and compliance teams.',
      pros: ['Knows local law and responds in local hours.', 'Develops useful skills at the centre.'],
      cons: ['Often duplicates the work of the group.', 'Interpretations drift apart.'],
      bestWhen: 'Local law has substantial duties of its own.',
    },
    {
      name: 'One control, one proof',
      description: 'Group and local experts agree on a common control set. Tools create the evidence, and both accept it.',
      pros: ['Removes repeated checks.', 'Gives equal standing to work from any site.'],
      cons: ['Needs patient alignment between experts.', 'Depends on shared tools.'],
      bestWhen: 'Sites use the same platform and squads own whole slices.',
    },
  ],
  recommendedDefault: {
    choice: 'One control set for the group, met once with automatic proof, with a small local role that covers national law and supports the squads.',
    why: 'It ends duplicate work while keeping true local duties visible. Since the proof comes from tools, distance no longer matters for trust.',
    changeIf: [
      'A supervisor requires review in the home country: automate everything else, and keep that single approval.',
      'Sites use different platforms: agree on the content of the evidence first, and accept different formats for a time.',
      'The centre has just opened: accept checks by headquarters with an end date and conditions for ending them.',
    ],
  },
  steps: [
    { title: 'Lay the controls side by side', detail: 'List what the group, the centre and local law demand for one slice. Mark repeats and gaps.' },
    { title: 'Map data across borders', detail: 'Show which personal or sensitive data moves, from where to where, and who approved it. Involve the data protection officer.' },
    { title: 'Agree a single control set', detail: 'For each requirement, decide who performs it, where the proof is stored and who relies on it.' },
    { title: 'Set limits for risk acceptance', detail: 'Define which risks a tribe lead, the Head of the GCC and group risk may each accept.' },
    { title: 'Pilot on one release path', detail: 'Let group auditors test the automatic evidence before you extend it.' },
    { title: 'Include control in the transfer', detail: 'Make control knowledge a condition for transferring a slice, and train the squad with real cases.' },
    { title: 'Plan for the loss of a site', detail: 'Decide which services another location takes over, and practise a handover each year.' },
  ],
  referenceTables: [
    {
      title: 'One control, one proof',
      caption: 'Examples of controls that are often performed twice, and a single version of each',
      columns: ['Requirement', 'Performed once by', 'Proof accepted at both sites'],
      rows: [
        ['Separate author and approver', 'Any qualified squad member at either site', 'Approval stored with the change'],
        ['Access review', 'Tribe lead for the slice, whatever the location', 'Report from the group identity system'],
        ['Cross-border data', 'Data protection officer, before the slice moves', 'Approved data map with its legal basis'],
        ['Quality before release', 'The squad, through automated tests', 'Pipeline result for each release'],
        ['Risk acceptance', 'The person named for that level of risk', 'Dated entry in the common register'],
        ['Site continuity', 'Heads of both sites together', 'Report from the yearly exercise'],
      ],
    },
  ],
  inputs: [
    'Group control library and audit findings',
    'Duties under national law at the centre',
    'Data flows for each slice in the transfer plan',
    'Service criticality and existing recovery plans',
  ],
  outputs: [
    'Single control set with owners at named sites',
    'Approved data map for each transferred slice',
    'Risk acceptance limits by role',
    'Continuity plan tested between locations',
  ],
  owner: {
    accountable: 'Group Chief Risk Officer or equivalent',
    supportedBy: ['Compliance lead at the centre', 'Data protection officer', 'Tribe leads', 'Internal audit as an adviser'],
    note: 'The compliance lead at the centre works for local leaders each day and has a direct line to the group function.',
  },
  templateIds: ['risk-register'],
  example: {
    illustrative: true,
    title: 'Four approvals become one',
    context: 'A lift manufacturer wants its centre to own the maintenance planning service. Each release passes two quality teams and two approvers in two countries.',
    body: [
      'Experts from both sites compare the checks on a wall. Three are identical, and in one case each team believed that the other did the real work.',
      'They keep a single approval by a second engineer, recorded in the pipeline. Group audit samples ten releases and finds the proof stronger than before.',
      'The data map reveals that technicians\' home addresses would cross a border without need. The field is removed from the interface, and the transfer proceeds on its planned date.',
    ],
  },
  antiPatterns: [
    { name: 'Checking the checkers', signal: 'A local quality team prepares work for inspection by a second quality team.', response: 'Choose the check that finds more, and drop the other.' },
    { name: 'Privacy at the last minute', signal: 'The question about data transfer is raised one week before go-live.', response: 'Require an approved data map at the beginning of each transfer.' },
    { name: 'Risk by email', signal: 'Squads report risks upwards, and nobody answers.', response: 'Give each level the right to accept some risks and a date by which others must decide.' },
    { name: 'Single point of the world', signal: 'After several transfers, only one building can run a vital service.', response: 'Treat success as a new risk, and train a partner team elsewhere.' },
  ],
  measures: [
    { name: 'Controls performed twice', definition: 'Requirements that are still checked separately at both sites.', readingIt: 'Ask what the second check found in the past year. If the answer is nothing, propose to end it.' },
    { name: 'Risks awaiting a decision', definition: 'Reported risks without an accepted response, with their age.', readingIt: 'Old entries reveal unclear limits or an overloaded person.' },
    { name: 'Transfers delayed by control questions', definition: 'Slices whose transfer moved because of a late control or data issue.', readingIt: 'Each delay shows a question to ask earlier next time.' },
  ],
  regionalNote: {
    region: 'India',
    note: 'The Digital Personal Data Protection Rules were notified in November 2025 with an eighteen-month period for phased compliance. Ask counsel which duties already apply to your centre.',
  },
  regulatedNote:
    'Supervisors in several sectors treat work done by a group company as outsourcing. Check notice, audit and exit requirements in each home country before a critical service moves.',
  sourceIds: ['dora-change-approval', 'india-dpdp-rules'],
} satisfies ComponentContent
