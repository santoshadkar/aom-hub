import type { Canvas } from '@/schema'

export default {
  orgId: 'gcc',
  title: 'Operating model canvas for a capability centre',
  execSummary: [
    'The model on one page: the centre takes over complete slices of global value streams, and authority moves with the work in dated stages.',
    'Every box needs agreement at both sites. Use the page in a joint session, and mark where headquarters and the centre see things differently.',
  ],
  cells: [
    { componentId: 'vision-strategy-outcomes', position: 'A joint vision to reach the ownership stage, starting with two or three named capabilities.' },
    { componentId: 'customers-value-streams', position: 'Work follows global value streams. Teams at the centre know the end customer behind each request.' },
    { componentId: 'organisation-team-design', position: 'Whole squads in one location, inside tribes shared with headquarters. Split squads only as a stage.' },
    { componentId: 'roles-decision-rights', position: 'Paired product ownership with a transfer date. Clear split between local and global managers.' },
    { componentId: 'people-capability', position: 'Global career paths open at the centre, with local growth in product, architecture and leadership.' },
    { componentId: 'governance', position: 'One forum for each topic, delegated limits and a partnership charter reviewed every quarter.' },
    { componentId: 'funding-commercials', position: 'A base budget for the site, with squads moving to value stream funding one stream at a time.' },
    { componentId: 'portfolio-demand', position: 'One front door for all business units, one ranking and firm limits on open work.' },
    { componentId: 'planning-ways-of-working', position: 'Quarterly planning across sites, written updates first, and shared hours kept for discussion.' },
    { componentId: 'engineering-excellence', position: 'The same engineering standards at every site, with production access for squads that own a slice.' },
    { componentId: 'metrics', position: 'Value to the parent company, ownership share, decision delay and attrition, seen by both sites.' },
    { componentId: 'leadership-culture-change', position: 'Leaders at headquarters invite challenge. Leaders at the centre practise making the decision.' },
    { componentId: 'tools-data', position: 'One global toolset and workflow standard, with equal access and no separate local trackers.' },
    { componentId: 'risk-compliance-quality', position: 'Group controls met once through automatic evidence, with cross-border data rules built in.' },
    { componentId: 'ai-enablement', position: 'Group AI policy applied locally, with the centre leading selected uses for the whole company.' },
  ],
} satisfies Canvas
