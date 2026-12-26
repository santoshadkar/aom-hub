import type { Raci } from '@/schema'

export default {
  orgId: 'gcc',
  title: 'Roles and RACI across headquarters and the centre',
  execSummary: [
    'This table shows the recommended position after ownership of a slice has moved to the centre. During the transfer, the headquarters Product Owner holds the entries of the local one.',
    'Its most important feature is that daily product and release decisions belong to a role at the centre.',
  ],
  roles: [
    { id: 'executive', name: 'Sponsoring executive (headquarters)', short: 'HQ sponsor', purpose: 'Protects the partnership and removes obstacles in the parent company.', decides: 'Which slices move to the centre, and the funding for them.' },
    { id: 'stream-owner', name: 'Global value stream owner', short: 'Stream owner', purpose: 'Answers for the result of a whole value stream across sites.', decides: 'Goals and priorities between the squads in the stream.' },
    { id: 'head', name: 'Head of the GCC', short: 'Head of GCC', purpose: 'Builds a healthy, capable centre and leads its growth in ownership.', decides: 'Local organisation, hiring plan and leadership roles.' },
    { id: 'local-po', name: 'Product Owner at the centre', short: 'Local PO', purpose: 'Owns the backlog of a slice, in regular contact with its business users.', decides: 'Backlog order, scope trade-offs and timing of releases.' },
    { id: 'tribe', name: 'Tribe lead', short: 'Tribe lead', purpose: 'Supports several squads and connects them across sites.', decides: 'Capacity moves inside the tribe, and handling of dependencies.' },
    { id: 'chapter', name: 'Chapter lead', short: 'Chapter lead', purpose: 'Manages and develops people who share a skill.', decides: 'Performance feedback, growth plans and craft standards.' },
    { id: 'squad', name: 'Squad', short: 'Squad', purpose: 'Builds, releases and supports its slice.', decides: 'Technical approach, estimates and working agreements.' },
    { id: 'risk', name: 'Group risk and compliance', short: 'Group risk', purpose: 'Sets the controls that the whole group must meet.', decides: 'Control requirements, and acceptance of the evidence.' },
  ],
  roleChanges: [
    { from: 'Offshore project coordinator', to: 'Tribe lead or Product Owner', whatChanges: 'Stops passing on messages. Takes real decisions about capacity or about the product.' },
    { from: 'Local proxy Product Owner', to: 'Product Owner at the centre', whatChanges: 'Receives authority in dated steps, with direct contact with business users.' },
    { from: 'Headquarters Product Owner', to: 'Stream owner or owner of a new product', whatChanges: 'Hands over daily decisions, and sets goals and limits.' },
    { from: 'Local functional manager', to: 'Chapter lead', whatChanges: 'Develops people and standards while the squad backlog directs the work.' },
    { from: 'Site delivery head', to: 'Head of the GCC with a capability agenda', whatChanges: 'Is judged on ownership and value, not on seats filled and hours delivered.' },
  ],
  activities: [
    { activity: 'Choose the next slice to transfer', accountable: 'executive', responsible: ['head', 'stream-owner'], consulted: ['tribe', 'risk'], informed: ['squad'] },
    { activity: 'Set quarterly goals for the value stream', accountable: 'stream-owner', responsible: ['stream-owner', 'local-po'], consulted: ['tribe'], informed: ['executive', 'head', 'squad'] },
    { activity: 'Prioritise the slice\'s backlog', accountable: 'local-po', responsible: ['local-po'], consulted: ['squad', 'stream-owner'], informed: ['tribe'] },
    { activity: 'Approve a normal release', accountable: 'local-po', responsible: ['squad'], consulted: [], informed: ['stream-owner', 'risk'] },
    { activity: 'Approve a release with high regulatory risk', accountable: 'risk', responsible: ['squad', 'local-po'], consulted: ['stream-owner'], informed: ['tribe'] },
    { activity: 'Resolve a dependency between sites', accountable: 'tribe', responsible: ['tribe'], consulted: ['local-po', 'squad'], informed: ['stream-owner'] },
    { activity: 'Hire and place people at the centre', accountable: 'head', responsible: ['chapter'], consulted: ['tribe', 'squad'], informed: ['executive'] },
    { activity: 'Review performance and growth', accountable: 'chapter', responsible: ['chapter'], consulted: ['local-po', 'tribe'], informed: ['head'] },
    { activity: 'Handle a live incident overnight', accountable: 'squad', responsible: ['squad'], consulted: ['tribe'], informed: ['local-po', 'stream-owner'] },
    { activity: 'Define mandatory controls', accountable: 'risk', responsible: ['risk'], consulted: ['tribe', 'squad'], informed: ['head', 'local-po'] },
    { activity: 'Lead the quarterly partnership review', accountable: 'executive', responsible: ['head', 'executive'], consulted: ['stream-owner', 'tribe'], informed: ['chapter', 'squad'] },
  ],
  notes: [
    'Tribe, squad and chapter are words to adapt, not a framework to install. Use the parent company\'s own terms where they exist.',
    'Regulation may require some approvals to remain with a named person in another country. Show these as separate rows.',
  ],
  sourceIds: ['scrum-guide-2020'],
} satisfies Raci
