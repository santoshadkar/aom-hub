import type { ComponentContent } from '@/schema'

export default {
  componentId: 'organisation-team-design',
  orgId: 'gcc',
  execSummary: [
    'A capability centre often mirrors the functions at headquarters. Local teams then receive fragments of work and wait overnight for answers.',
    'We recommend squads that own a whole slice of a global value stream, grouped into tribes that match the parent company\'s business areas, with decision rights moved to the centre in agreed stages.',
    'Success depends on headquarters giving up some control. Without that agreement, a new structure only renames the existing handoffs.',
  ],
  purpose:
    'Shape the centre so that its squads own complete pieces of the parent company\'s value streams, rather than tasks passed across time zones, and so that ownership can grow as trust grows.',
  designQuestions: [
    { question: 'Which global value streams could the centre own from request to live operation?', whyItMatters: 'Complete ownership is what separates a capability owner from an extra pair of hands.' },
    { question: 'Should a squad sit in one location, or be split between headquarters and the centre?', whyItMatters: 'A split squad depends on overlapping hours for every conversation. A single-site squad needs local authority to decide.' },
    { question: 'Which decisions still have to go to headquarters, and how long does each one take?', whyItMatters: 'Decision latency often delays work more than the work itself, and structure alone will not remove it.' },
    { question: 'Who guides a squad member day to day when they have a local manager and a global functional manager?', whyItMatters: 'Dual reporting is workable only if each manager\'s part is clear to the person being managed.' },
    { question: 'Which specialist knowledge exists only at headquarters today?', whyItMatters: 'Those gaps decide which squads can take ownership now and which need a transfer period first.' },
    { question: 'Which services should the centre provide to every region, not only to its own squads?', whyItMatters: 'A global platform team is a natural way for a centre to become a recognised owner.' },
    { question: 'What must a squad understand about distant systems, regions and policies before it can act alone?', whyItMatters: 'Distance adds cognitive load. A squad that has to remember whom to ask in four countries has less room for the product.' },
  ],
  options: [
    {
      name: 'Functional extension of headquarters',
      description: 'Local groups for development, testing and support report to the matching function at headquarters, which plans and assigns the work.',
      pros: ['Quick to set up, because headquarters keeps its existing structure.', 'Standards stay consistent within each global function.'],
      cons: ['Each item crosses sites several times before it is finished.', 'Local people have little room to grow beyond task delivery.'],
      bestWhen: 'The centre is new, and the first aim is to prove quality and hire a stable core.',
    },
    {
      name: 'Split squads across sites',
      description: 'One squad has members at both sites, typically with the Product Owner at headquarters and most engineers at the centre.',
      pros: ['Business knowledge reaches the engineers directly, without a relay.', 'Builds personal trust between sites early on.'],
      cons: ['All events compete for a few shared working hours.', 'The smaller site can become a group of observers when decisions are made in corridors.'],
      bestWhen: 'Knowledge has to be transferred and the sites share enough of the working day for real collaboration.',
    },
    {
      name: 'Whole squads at the centre, aligned to global tribes',
      description: 'Each squad sits in one location and owns a slice of a global value stream. The tribe spans sites and shares goals.',
      pros: ['Daily decisions happen in one time zone.', 'Gives senior local staff real ownership, which supports retention.'],
      cons: ['Needs local product and architecture skills that take time to build.', 'Headquarters may continue to work around the squad out of habit.'],
      bestWhen: 'The centre has proven delivery, and at least one business unit is ready to delegate outcomes.',
    },
    {
      name: 'Centre as global platform owner',
      description: 'The centre runs shared platforms, such as data, testing or cloud foundations, for all regions of the parent company.',
      pros: ['Creates clear, visible ownership with internal customers worldwide.', 'Clear service boundaries reduce the need for overlapping hours.'],
      cons: ['The link to business outcomes is indirect and needs explaining.', 'Support expectations can spread across every time zone.'],
      bestWhen: 'The parent company has duplicated tooling across regions and the centre has engineering depth.',
    },
  ],
  recommendedDefault: {
    choice: 'Whole squads at the centre that own a slice of a global value stream, inside tribes shared with headquarters. Use split squads only as a transfer stage with an end date.',
    why: 'It attacks the main constraint in this setting, which is waiting for decisions across time zones. It also gives the parent company a clear unit to which it can hand over more ownership.',
    changeIf: [
      'The centre is newly opened: begin with functional groups or split squads, and set a date to review the move to whole squads.',
      'Headquarters will not delegate product decisions: agree a partnership charter first, because the structure cannot fix that alone.',
      'Regional platforms are heavily duplicated: make platform ownership the first step and add value stream squads later.',
    ],
  },
  steps: [
    { title: 'Trace work across the sites', detail: 'Follow several recent items from business request to live use. Mark every point where they crossed a site, a function or a time zone.' },
    { title: 'Choose candidate slices', detail: 'With each business unit, pick areas where the centre already does most of the work and could take on the remainder.' },
    { title: 'Rate readiness for each slice', detail: 'Look at product knowledge, architecture knowledge, production access and the willingness of headquarters to delegate.' },
    { title: 'Shape squads and tribes', detail: 'Form single-site squads around the ready slices. Give each tribe one set of goals across sites, and chapters for shared skills.' },
    { title: 'Size the slice to the squad', detail: 'Compare the business rules, systems and regions in each slice with what one squad can truly master. Start with a smaller slice, and widen it once the squad is stable.' },
    { title: 'Settle dual reporting', detail: 'State in writing who sets priorities, who reviews performance and who approves leave. Test it with real cases from the last quarter.' },
    { title: 'Plan the transfer of knowledge', detail: 'For each gap, name the headquarters expert, the local successor, the overlap period and the evidence that the transfer is complete.' },
    { title: 'Move decision rights in stages', detail: 'List the decisions that move now, those that move after agreed evidence and those that stay global. Record them in the partnership charter.' },
    { title: 'Review with both sites', detail: 'Each quarter, headquarters and centre leaders look at latency, ownership and attrition together and agree the next slice to transfer.' },
  ],
  referenceTables: [
    {
      title: 'Is the slice too big?',
      caption: 'How cognitive load shows itself when ownership moves to another site',
      columns: ['What you notice', 'Likely reason', 'What helps'],
      rows: [
        ['The squad still asks former experts after the transfer', 'The slice contains more history than was handed over', 'Delay the next part, and work through real cases together'],
        ['Answers differ between regions', 'One squad serves markets with different rules', 'Take over one region first, or give the rules an owner in each market'],
        ['Engineers avoid parts of the code', 'Old systems came without time to learn them', 'Ask an enabling team at headquarters to coach for a limited time'],
        ['The Product Owner is always in meetings', 'Too many business units for one person', 'Reduce the number of units, or split the slice'],
        ['On-call duty frightens people', 'The squad cannot see how systems behave abroad', 'Add monitoring and shared practice before the duty begins'],
      ],
    },
  ],
  inputs: [
    'Global value stream or business capability map of the parent company',
    'Current reporting lines, both local and global',
    'Decision log showing what was referred to headquarters and how long it took',
    'Local regulations and policies on data access, employment and working hours',
  ],
  outputs: [
    'Tribe and squad map covering headquarters, the centre and any other sites',
    'Dual reporting agreement with a worked example for each role',
    'Knowledge transfer plan with named successors and completion evidence',
    'Staged list of decision rights, included in the partnership charter',
  ],
  owner: {
    accountable: 'Head of the GCC, jointly with the sponsoring executive at headquarters',
    supportedBy: ['Tribe leads at both sites', 'Global functional heads', 'Local HR', 'Enterprise architecture'],
    note: 'This is the one component where joint accountability is deliberate. If only the centre owns it, headquarters can ignore the design. Name one tie-breaker.',
  },
  templateIds: ['team-charter', 'team-api'],
  example: {
    illustrative: true,
    title: 'A retail group moves supplier onboarding to its centre',
    context: 'A retail group has a capability centre of about 200 people organised by function. Supplier onboarding passes between sites six times before a change goes live.',
    body: [
      'The two sites choose supplier onboarding as the first slice, because the centre already builds and supports most of it. One squad at the centre takes the full scope.',
      'A Product Owner at headquarters works alongside a local successor for two quarters. Pricing rules stay with headquarters, while backlog order and release timing move to the centre.',
      'A data platform team, also at the centre, serves this squad and a pricing squad at headquarters. This gives the centre a service that the whole group relies on.',
    ],
    diagram: {
      title: 'One tribe across two sites',
      description: 'The headquarters business owner works in collaboration with the onboarding squad at the centre and with the pricing squad at headquarters. An architecture enabling team facilitates the onboarding squad. The data platform team at the centre provides a service to both squads.',
      layers: [
        { label: 'Headquarters business', nodes: [{ id: 'business', name: 'Business owner', kind: 'outside' }] },
        { label: 'One tribe, two sites', nodes: [
          { id: 'pricing', name: 'Pricing squad (HQ)', kind: 'stream-aligned' },
          { id: 'onboarding', name: 'Onboarding squad (centre)', kind: 'stream-aligned' },
        ] },
        { label: 'Based at the centre', nodes: [
          { id: 'data', name: 'Data platform team', kind: 'platform' },
          { id: 'architecture', name: 'Architecture coaches', kind: 'enabling' },
        ] },
      ],
      links: [
        { from: 'business', to: 'onboarding', mode: 'collaboration' },
        { from: 'business', to: 'pricing', mode: 'collaboration' },
        { from: 'architecture', to: 'onboarding', mode: 'facilitating' },
        { from: 'data', to: 'onboarding', mode: 'x-as-a-service' },
        { from: 'data', to: 'pricing', mode: 'x-as-a-service' },
      ],
    },
  },
  antiPatterns: [
    { name: 'Squads in name only', signal: 'The chart shows squads, yet headquarters still sends task lists to individuals.', response: 'Route all requests through the squad backlog, and ask headquarters leaders to state outcomes, not assignments.' },
    { name: 'The overnight relay', signal: 'A simple question costs a full day because the only person who can answer is asleep.', response: 'Move that decision to the centre, or appoint a local deputy with written limits.' },
    { name: 'Permanent proxy', signal: 'A local proxy Product Owner has carried messages for years without being allowed to decide anything.', response: 'Set out a path with dates and evidence that leads to full ownership of a defined scope.' },
    { name: 'Late meetings always fall on one side', signal: 'Staff at the centre attend evening calls every day, while headquarters never changes its hours.', response: 'Rotate the inconvenience, reduce live meetings and prefer written decisions.' },
    { name: 'Only the leftovers transfer', signal: 'The centre is handed old systems to maintain while new work stays at headquarters.', response: 'Include at least one growth area in each transfer round and track the mix openly.' },
  ],
  measures: [
    { name: 'End-to-end ownership share', definition: 'Portion of the centre\'s squads that own a slice from request to live operation, using criteria agreed with headquarters.', readingIt: 'Growth shows the move away from task delivery. Check the criteria every year so the label keeps its meaning.' },
    { name: 'Decision latency across sites', definition: 'Elapsed time between raising a decision for headquarters and receiving a usable answer.', readingIt: 'Sort by decision type. The slowest types are the best candidates for delegation.' },
    { name: 'Site crossings per item', definition: 'Number of times a work item moves from one location to another before it goes live.', readingIt: 'Sample a few items each quarter. A steady fall shows that slices are becoming complete.' },
    { name: 'Regretted attrition in key roles', definition: 'Departures of people in product, architecture and lead roles whom the centre wanted to keep.', readingIt: 'Read it with exit themes. Lack of ownership and growth is a design signal, not only a pay issue.' },
  ],
  regulatedNote:
    'If the parent company is regulated, confirm which production access, customer data and approvals may legally sit outside the home country before you assign full ownership of a slice.',
  regionalNote: {
    region: 'India',
    note: 'With a North American headquarters, the shared working day can be very short. Favour single-site squads and written decisions, and confirm late-shift and transport duties with local HR and legal advisers.',
  },
  sourceIds: ['team-topologies-key-concepts', 'team-topologies-book-2e'],
} satisfies ComponentContent
