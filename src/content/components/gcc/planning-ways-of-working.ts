import type { ComponentContent } from '@/schema'

export default {
  componentId: 'planning-ways-of-working',
  orgId: 'gcc',
  execSummary: [
    'Overlapping hours are the scarcest resource between a centre and headquarters. Many teams spend them on status updates that could have been read.',
    'We recommend planning by quarter across sites, keeping squad events inside one time zone, and putting updates in writing before any joint call.',
    'Rotate the inconvenient hour. How meeting times are shared says more about partnership than any charter.',
  ],
  purpose:
    'Give squads at the centre a full working rhythm of their own, connect it with headquarters at a few well-chosen moments, and use shared hours for thinking together and not for reporting.',
  designQuestions: [
    { question: 'How many hours do the sites truly share, in summer and in winter?', whyItMatters: 'Clock changes and local habits can remove an hour that every plan depends on.' },
    { question: 'Which conversations need both sites live, and which could be read?', whyItMatters: 'Each live status call uses the time that a real decision will need later.' },
    { question: 'Can a squad finish a normal week without a call to headquarters?', whyItMatters: 'If not, the squad\'s scope or its authority is incomplete, and no meeting will repair that.' },
    { question: 'Do both sites use the same meaning of "done"?', whyItMatters: 'Different meanings surface during joint testing, when there is least time to resolve them.' },
    { question: 'Whose public holidays and festivals shape the plan?', whyItMatters: 'Plans made at one site often ignore the other\'s calendar, and people quietly work through it.' },
  ],
  options: [
    {
      name: 'Shared events across sites',
      description: 'Squads at both sites hold daily and cycle events together in the overlapping hours.',
      pros: ['Builds personal contact and common context.', 'Useful while knowledge is being transferred.'],
      cons: ['Consumes nearly all shared time.', 'One site always speaks at the end of its day.'],
      bestWhen: 'A squad is split across sites for a limited period.',
    },
    {
      name: 'Local rhythm, joint checkpoints',
      description: 'Each squad runs its own events. Sites meet for quarterly planning, a weekly dependency call and a joint review.',
      pros: ['Leaves shared hours for decisions and problems.', 'Squads can protect a normal working day.'],
      cons: ['Written updates must be good and on time.', 'Personal links need separate care.'],
      bestWhen: 'Squads sit in one location and own a clear slice.',
    },
    {
      name: 'Continuous handover between sites',
      description: 'Work passes from one site to the other at the end of each day.',
      pros: ['Can shorten the reaction to urgent live problems.', 'Avoids night shifts for support.'],
      cons: ['Creative work loses context at every handover.', 'Each morning starts with understanding someone else\'s work.'],
      bestWhen: 'The work is incident response with clear records, and rarely for new development.',
    },
  ],
  recommendedDefault: {
    choice: 'A local rhythm for each squad with joint checkpoints: quarterly planning across sites, one weekly dependency call and a joint review every cycle.',
    why: 'It matches single-site squads that own a whole slice, and it keeps the precious shared hours for matters that need a conversation. It also makes the working day sustainable at both ends.',
    changeIf: [
      'A squad is split during a transfer: share more events for that period, and end them on the transfer date.',
      'The sites share most of the working day: hold more conversations live and write less.',
      'The centre provides live support for the group: add a structured daily handover for incidents only.',
    ],
  },
  steps: [
    { title: 'Map the shared hours', detail: 'Draw the working day of each site for every season. Mark the hours that are fair to both.' },
    { title: 'Sort the existing meetings', detail: 'For each joint meeting, decide whether to keep it live, turn it into writing or move it fully to one site.' },
    { title: 'Set the written update', detail: 'Agree a short format with progress, risks, decisions needed and by when. Publish it at the end of the sender\'s day.' },
    { title: 'Align the meaning of done', detail: 'Compare the definitions used at each site on one real item, then write a single version for the value stream.' },
    { title: 'Plan the quarter together', detail: 'Prepare in writing at each site, then hold two or three short sessions on successive days in place of one very long call.' },
    { title: 'Publish one calendar', detail: 'Include holidays, festivals, school breaks and release freezes for every site. Plan capacity from it.' },
    { title: 'Rotate the burden', detail: 'Alternate the time of joint events, and check every quarter which site carried more late or early hours.' },
  ],
  inputs: [
    'Working hours and public holidays for each site',
    'List of present joint meetings with their purpose',
    'Dependencies between squads at different sites',
    'Definitions of done used across the value stream',
  ],
  outputs: [
    'Cadence calendar covering all sites',
    'Written update format, with an example of good practice',
    'One Definition of Done for each value stream',
    'Quarterly plan with decisions needed from each site',
  ],
  owner: {
    accountable: 'Tribe lead',
    supportedBy: ['Squads at both sites', 'Global value stream owner', 'Scrum Masters or agile coaches', 'Site administration'],
    note: 'Where a tribe has a lead at each site, name one of them as accountable for the calendar.',
  },
  templateIds: ['quarterly-planning-agenda', 'working-agreement', 'definition-of-ready-and-done'],
  example: {
    illustrative: true,
    title: 'Giving back the evenings',
    context: 'Squads at a centre that serves a home appliance maker join headquarters calls until nine in the evening, four days a week.',
    body: [
      'The tribe lead lists 17 joint meetings. Six only share status and become written updates. Five concern a single site and move there completely.',
      'Quarterly planning changes from one eight-hour call to three sessions of two hours. Each site reads the other\'s draft before the first one.',
      'Joint reviews alternate between an early and a late slot. After a quarter, people at the centre have one late evening every two weeks, and headquarters has one early morning.',
    ],
  },
  antiPatterns: [
    { name: 'The nightly report call', signal: 'Each evening the centre reads out progress to managers who have just started their day.', response: 'Publish the update in writing, and keep the call only for questions that remain.' },
    { name: 'Planning done for the centre', signal: 'The quarterly plan arrives from headquarters with the squads\' work already divided.', response: 'Bring outcomes to the session and let the squads propose how much they can take on.' },
    { name: 'Invisible holidays', signal: 'A key release is planned during a major festival at the centre.', response: 'Plan from one shared calendar, and ask each site to confirm its capacity.' },
    { name: 'Silence taken as agreement', signal: 'Nobody from the centre speaks on the call, and concerns appear later in private messages.', response: 'Collect views in writing first, then ask each site to open one topic.' },
  ],
  measures: [
    { name: 'Use of shared hours', definition: 'How the hours in joint meetings divide between decisions, problem solving and status.', readingIt: 'Sample one week each quarter. Status should shrink towards nothing.' },
    { name: 'Days without a cross-site wait', definition: 'Working days in a cycle on which a squad was not held up by the other site.', readingIt: 'If this is low in spite of good updates, the squad probably lacks authority or skills.' },
    { name: 'Out-of-hours balance', definition: 'Joint events outside normal hours for each site during the quarter.', readingIt: 'The numbers need not match exactly, but both sites should see the balance as fair.' },
  ],
  regionalNote: {
    region: 'India',
    note: 'Dates of several major festivals move each year, and some holidays differ by state. Confirm the calendar for each city before quarterly planning.',
  },
  sourceIds: ['scrum-guide-2020'],
} satisfies ComponentContent
