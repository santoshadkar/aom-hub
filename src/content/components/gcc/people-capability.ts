import type { ComponentContent } from '@/schema'

export default {
  componentId: 'people-capability',
  orgId: 'gcc',
  execSummary: [
    'Talented people join a centre for the brand and leave when they discover that senior roles exist only elsewhere. Pay slows that down but does not stop it.',
    'We recommend global career paths that can be completed at the centre, and planned growth in product, architecture and leadership skills.',
    'The skills that make a centre an owner are not the ones it was first built to hire.',
  ],
  purpose:
    'Build the product, architecture and leadership skills that ownership needs, give people at the centre the same chances as colleagues elsewhere, and keep the experience that the group depends on.',
  designQuestions: [
    { question: 'What is the highest role a person can reach without leaving this location?', whyItMatters: 'People work it out quickly by looking around. The answer shapes their plans.' },
    { question: 'Which skills do we lack for the slices we want to own?', whyItMatters: 'Engineering depth is often strong, while product sense and customer contact are new.' },
    { question: 'Do the same title and grade mean the same thing at each site?', whyItMatters: 'Differences cause quiet offence and make moves between sites harder.' },
    { question: 'Who decides on promotions: local, functional or global leaders?', whyItMatters: 'If people who have never met the candidate decide, visibility counts more than contribution.' },
    { question: 'How do we develop managers who were promoted very quickly?', whyItMatters: 'Fast growth creates young managers. Their habits shape the experience of whole teams.' },
  ],
  options: [
    {
      name: 'Local career structure',
      description: 'The centre has its own grades, paths and reward rules, suited to the local market.',
      pros: ['Responds quickly to local competition for talent.', 'Easy to adapt to local law and custom.'],
      cons: ['Separates the centre from the rest of the group.', 'The ceiling is reached early.'],
      bestWhen: 'The centre is a separate business with little movement between sites.',
    },
    {
      name: 'One global framework with local pay',
      description: 'Roles, levels and expectations are the same worldwide. Pay follows the local market.',
      pros: ['Makes roles at any site comparable.', 'Opens global positions to people at the centre.'],
      cons: ['Global processes can be slow in a fast market.', 'Assessors must learn to recognise different styles.'],
      bestWhen: 'The centre aims to own capabilities for the group.',
    },
    {
      name: 'Rotation and exchange',
      description: 'Selected people spend time at the other site, in both directions, as part of their growth.',
      pros: ['Builds trust and understanding that last for years.', 'Moves knowledge without documents.'],
      cons: ['Costs money and depends on visas and family situations.', 'Excludes those who cannot travel, unless remote options exist.'],
      bestWhen: 'A slice or a leadership role is about to move. Use it alongside a common framework.',
    },
  ],
  recommendedDefault: {
    choice: 'One global framework with local pay, some global roles based at the centre from the start, and focused development in product, architecture and leadership.',
    why: 'Equal levels make ownership credible, and visible senior roles at the centre keep ambitious people. Focused development closes the gaps that most often delay a transfer.',
    changeIf: [
      'The group has no common framework: match roles for the two or three slices in transfer, and extend from there.',
      'The local market moves very fast: allow local pay reviews more often, within the same levels.',
      'The centre is new: concentrate on good first managers and on onboarding, before building paths.',
    ],
  },
  steps: [
    { title: 'Draw the ceiling', detail: 'Mark all roles above a certain level by location. Share the picture with the sponsor.' },
    { title: 'List skills for ownership', detail: 'For each slice to be transferred, note the product, domain, architecture and leadership skills required and who has them now.' },
    { title: 'Align levels', detail: 'Compare real roles at both sites on scope and impact. Correct titles that mislead.' },
    { title: 'Name global roles for the centre', detail: 'Choose at least one or two positions with group-wide scope that will be based at the centre.' },
    { title: 'Grow product skills by doing', detail: 'Pair future Product Owners with experienced ones, and give them direct time with customers and business users.' },
    { title: 'Support new managers', detail: 'Provide coaching, a peer group and a small span of people during the first year.' },
    { title: 'Make promotions fair', detail: 'Include assessors from several sites, use written evidence and review the pattern of results by location.' },
  ],
  inputs: [
    'Role levels and senior positions by location',
    'Skills needed for the next slices to be transferred',
    'Attrition data with themes from exit talks',
    'Local labour market information and employment law',
  ],
  outputs: [
    'Common role levels with examples from each site',
    'Skills plan for every slice in transfer',
    'Global roles that are based at the centre',
    'Development programme for new managers and Product Owners',
  ],
  owner: {
    accountable: 'Group HR director',
    supportedBy: ['HR head at the centre', 'Head of the GCC', 'Chapter leads', 'Global functional heads'],
    note: 'The framework is a group matter. The HR head at the centre leads its use locally and should have a voice in the group\'s design.',
  },
  templateIds: ['skills-matrix'],
  example: {
    illustrative: true,
    title: 'Raising the ceiling',
    context: 'A cruise operator\'s centre loses several architects in one year. All of them say that they liked the work and saw no next step.',
    body: [
      'A chart of senior roles makes the point: of 24 group architect positions, none is at the centre.',
      'The group opens two positions, chosen by a panel from three sites, on the basis of written design cases. One covers booking services for all brands.',
      'Four engineers start a product rotation, spending two months with business users on ships and in ports. Two of them become Product Owners for slices that move the following year.',
    ],
  },
  antiPatterns: [
    { name: 'Title inflation', signal: 'Grand titles are given to keep people, but the scope of work stays the same.', response: 'Offer real scope with the title, or be honest that the scope does not exist yet.' },
    { name: 'Hiring for tasks, hoping for owners', signal: 'Interviews test only coding, and later managers miss initiative and customer sense.', response: 'Include a product problem and a conversation with a business user in the selection.' },
    { name: 'Promotion by visibility', signal: 'Those who join late calls with headquarters advance more quickly than those who solve hard problems.', response: 'Ask for written evidence and local witnesses, and compare the results by location.' },
    { name: 'Training as an apology', signal: 'After each wave of resignations a new course catalogue appears.', response: 'Discuss scope, decision rights and roles first, and offer training that leads to them.' },
  ],
  measures: [
    { name: 'Global roles at the centre', definition: 'Positions with group-wide scope that are held by people based at the centre.', readingIt: 'Report it with the total number, so that everyone can see the proportion.' },
    { name: 'Successors ready', definition: 'Key roles for which a colleague at the centre could step in with confidence.', readingIt: 'Look first at slices in transfer. A gap there puts the date at risk.' },
    { name: 'Internal moves', definition: 'People who found their next role inside the group, at any site.', readingIt: 'A rise shows that growth does not require leaving. Check that chances are spread fairly.' },
  ],
  regionalNote: {
    region: 'India',
    note: 'Notice periods can be long and offers from other centres frequent, so plan successors early. Check current employment rules with local advisers.',
  },
  sourceIds: [],
} satisfies ComponentContent
