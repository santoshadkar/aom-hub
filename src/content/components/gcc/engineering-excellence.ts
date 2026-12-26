import type { ComponentContent } from '@/schema'

export default {
  componentId: 'engineering-excellence',
  orgId: 'gcc',
  execSummary: [
    'A squad cannot own a slice of a value stream if it must ask another continent to release its code or read its logs.',
    'We recommend one set of engineering standards for all sites, the same platforms and access, and production responsibility for squads that own a slice.',
    'The centre should help to write the standards. Following rules made elsewhere never built engineering pride.',
  ],
  purpose:
    'Ensure that engineers at the centre work with the same standards, tools and production access as anyone in the group, and can take full technical responsibility for what they own.',
  designQuestions: [
    { question: 'Can a squad at the centre release, observe and repair its own service?', whyItMatters: 'Any missing permission turns into a dependency on people who are asleep.' },
    { question: 'Which tools or environments are slower or restricted at the centre?', whyItMatters: 'A few seconds on every action, or a delayed licence, adds up to a second-class workplace.' },
    { question: 'Who takes part when group architecture decisions are made?', whyItMatters: 'If the centre learns of decisions afterwards, its best engineers will look for influence elsewhere.' },
    { question: 'Do the sites use different practices for good reasons or by accident?', whyItMatters: 'Accidental differences make shared code hard to maintain. Good ones may be worth spreading.' },
    { question: 'Is there a real security reason behind each access limit?', whyItMatters: 'Some limits come from law. Others come from a policy written before the centre existed.' },
  ],
  options: [
    {
      name: 'Headquarters runs releases and production',
      description: 'The centre develops and tests. A team at headquarters releases and operates the software.',
      pros: ['Few people hold sensitive access.', 'Satisfies strict rules quickly.'],
      cons: ['Each release waits for a handover.', 'Developers never see how their software behaves in use.'],
      bestWhen: 'Law or a regulator limits production access to certain countries.',
    },
    {
      name: 'Group platform with equal access',
      description: 'All sites use one engineering platform, with permissions based on role and not on location.',
      pros: ['Squads can own services completely.', 'Evidence for audit is the same everywhere.'],
      cons: ['Requires investment in identity and access control.', 'Group security must become comfortable with the change.'],
      bestWhen: 'The parent company already has, or plans, a shared platform.',
    },
    {
      name: 'Centre of engineering practice',
      description: 'The centre leads selected practices for the group, such as test automation or reliability.',
      pros: ['Gives the centre a visible technical voice.', 'Uses the scale of its engineering community.'],
      cons: ['Other sites may resist guidance from the centre.', 'Can draw strong engineers away from squads.'],
      bestWhen: 'The centre has proven depth in a practice that other sites need.',
    },
  ],
  recommendedDefault: {
    choice: 'A group platform with access by role, production responsibility for squads that own a slice, and shared authorship of standards across sites.',
    why: 'Technical ownership is what turns the promise of end-to-end responsibility into daily reality. One platform also gives risk colleagues a single place to look for evidence.',
    changeIf: [
      'Rules prohibit access from abroad: automate the release so that a local approver only confirms it, and give the squad masked logs.',
      'There is no group platform: agree common practices first, and let one value stream build the first shared pipeline.',
      'The centre already leads in one practice: make that leadership formal, with time and a mandate.',
    ],
  },
  steps: [
    { title: 'Test the path yourself', detail: 'Ask one engineer at each site to make the same small change and release it. Record each step, wait and refused permission.' },
    { title: 'Challenge the differences', detail: 'For every restriction at the centre, find the rule behind it and its owner. Remove those that have none.' },
    { title: 'Write standards together', detail: 'Form a small group from all sites for topics such as pipelines, testing, architecture records and secure coding.' },
    { title: 'Move production duties gradually', detail: 'Begin with reading logs, then supported releases, then releases alone, then on-call duty for the slice.' },
    { title: 'Agree support at night', detail: 'Decide who responds at which hours and how it is compensated, in line with local law.' },
    { title: 'Open architecture forums', detail: 'Rotate meeting times, use written proposals and make sure that engineers at the centre lead some of the topics.' },
    { title: 'Check security with the experts', detail: 'Review access and automated scans with group security, and store the evidence in the platform.' },
  ],
  inputs: [
    'Access rules and the policies on which they are based',
    'Tools and environments available at each site',
    'Release and incident records for the slices in scope',
    'Group architecture principles and open decisions',
  ],
  outputs: [
    'Common engineering standards with authors from every site',
    'Access model by role, approved by group security',
    'Plan for the stepwise transfer of production duties',
    'On-call arrangement that is fair and legally checked',
  ],
  owner: {
    accountable: 'Group Chief Technology Officer',
    supportedBy: ['Engineering head at the centre', 'Group security', 'Platform team', 'Enterprise architects'],
    note: 'Equal access needs a group decision. The engineering head at the centre prepares the case and leads the transfer.',
  },
  templateIds: ['engineering-baseline', 'definition-of-ready-and-done'],
  example: {
    illustrative: true,
    title: 'The same change from two cities',
    context: 'A paint manufacturer asks why its colour-matching service improves so slowly. Development takes place at the centre and releases at headquarters.',
    body: [
      'Two engineers make an identical text change. At headquarters it is live in one day. At the centre it takes nine, with five separate permission requests.',
      'Three of the restrictions have no known owner and are removed. One protects customer data and stays, with masked logs as a solution.',
      'Over two quarters the squad moves from supported releases to full on-call duty. An engineer from the centre now leads the group\'s standard on release pipelines.',
    ],
  },
  antiPatterns: [
    { name: 'Build here, release there', signal: 'Finished changes wait for the weekly window of a release team in another country.', response: 'Automate the steps and let the owning squad release, with agreed checks as evidence.' },
    { name: 'Standards by email', signal: 'A new coding standard arrives as an attachment and takes effect on Monday.', response: 'Ask for co-authors at each site, and try the standard in two squads before making it general.' },
    { name: 'Second-class tools', signal: 'New licences and faster machines reach the centre a year after headquarters.', response: 'Plan tools by role across the group, and report differences between sites to the sponsor.' },
    { name: 'Owning the night only', signal: 'The centre handles incidents when headquarters sleeps, but may not change the code.', response: 'Give support duty and the right to repair to the same squad.' },
  ],
  measures: [
    { name: 'Squads that release alone', definition: 'Squads at the centre that can release their slice without action by another site.', readingIt: 'It is a direct test of technical ownership. Name the missing permission for each of the others.' },
    { name: 'Change lead time by service', definition: 'Time from committing a change to running it in production, as defined by DORA.', readingIt: 'Compare one service with its own past. Differences between unlike systems tell you little.' },
    { name: 'Standards with shared authors', definition: 'Group engineering standards that were written by people from more than one site.', readingIt: 'A simple sign of influence. Check too whether the standards are used at headquarters.' },
  ],
  regulatedNote:
    'Data residency, privileged access and outsourcing rules may limit what can be done from another country. Obtain a written view from group compliance for each restricted system.',
  sourceIds: ['dora-metrics'],
} satisfies ComponentContent
