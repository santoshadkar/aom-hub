import type { Roadmap } from '@/schema'

export default {
  orgId: 'gcc',
  title: 'Transformation roadmap for a capability centre',
  execSummary: [
    'The centre moves towards ownership one slice at a time. In every phase, headquarters changes as much as the centre does.',
    'A transfer is complete when decisions, budget and production access have moved, and not when the work has.',
  ],
  phases: [
    {
      id: 'discover',
      name: 'Discover',
      purpose: 'Reach a shared and honest view of what the centre owns today, and what the business units would like it to own.',
      weeks: 8,
      entry: [
        'A sponsoring executive at headquarters asks for the change.',
        'The Head of the GCC and one business unit leader are ready to take part.',
      ],
      activities: [
        'Collect views on trust, speed and quality from both sites, using the same questions.',
        'Trace a sample of decisions and handoffs between the sites.',
        'List slices of work by value, dependencies and readiness.',
        'Complete the maturity assessment at each site, and compare the scores.',
        'Check legal, tax and data limits for the most promising slices.',
      ],
      roles: [
        { role: 'Sponsoring executive', does: 'Explains the purpose at headquarters and answers fears.' },
        { role: 'Head of the GCC', does: 'Leads the review at the centre.' },
        { role: 'Global value stream owner', does: 'Describes the stream, its results and its pain.' },
        { role: 'Group risk and compliance', does: 'Points out limits on data and access early.' },
      ],
      deliverables: [
        'Joint picture of ownership, with examples',
        'Two sets of assessment scores and the main differences',
        'Short list of slices with first findings on legal and data limits',
      ],
      exit: [
        'Both sites agree on the present stage of the centre.',
        'Two or three candidate slices have a willing business unit.',
        'The sponsor has confirmed that authority may move.',
      ],
      risks: [
        { risk: 'Headquarters staff read the review as a threat to their jobs.', response: 'Speak with them first, and describe credible next roles.' },
        { risk: 'The centre presents only good news.', response: 'Ask for the last three failures, and thank people for telling them.' },
      ],
    },
    {
      id: 'design',
      name: 'Design',
      purpose: 'Agree what will move, to whom, by when and on what evidence, and record it in a partnership charter.',
      weeks: 8,
      entry: [
        'Candidate slices are chosen, and their business units are named.',
        'Known legal and data obstacles have an owner.',
      ],
      activities: [
        'Select the first slice and design a whole squad for it.',
        'Write decision limits and a transfer date for each decision.',
        'Draft the partnership charter with promises from both sites.',
        'Plan knowledge transfer through joint work on real cases.',
        'Prepare access, tools and one common set of controls.',
      ],
      roles: [
        { role: 'Global value stream owner', does: 'Agrees goals, limits and transfer dates.' },
        { role: 'Product Owner at the centre', does: 'Prepares to own the slice, together with the present owner.' },
        { role: 'Tribe lead', does: 'Builds the squad and plans the cadence across sites.' },
        { role: 'HR leads', does: 'Align levels, and support people whose roles change.' },
      ],
      deliverables: [
        'Partnership charter, signed by both sites',
        'Decision limits with transfer dates',
        'Approved data map, access plan and transfer plan',
      ],
      exit: [
        'Leaders at both sites have signed the charter.',
        'The squad has the skills needed for the whole slice, or a dated plan for each gap.',
        'Production access is approved for the date of transfer.',
      ],
      risks: [
        { risk: 'The transfer plan covers tasks and forgets authority.', response: 'Test it with ten real decisions, and ask who would make each one.' },
        { risk: 'Access requests take longer than the design.', response: 'Start them in the first week, and let the sponsor chase the oldest.' },
      ],
    },
    {
      id: 'pilot',
      name: 'Pilot',
      purpose: 'Transfer one slice completely, and learn what both sites must change for the next one.',
      weeks: 24,
      entry: [
        'The charter is signed, and the squad is complete at one location.',
        'The present and the future owner are paired, with time reserved.',
      ],
      activities: [
        'Work together on real cases, then switch the lead to the centre.',
        'Move release, support and decision rights in the agreed steps.',
        'Replace status calls with written updates, and keep joint reviews.',
        'Measure decision delay, quality and the view of the business unit.',
        'Hold a partnership review after each step, and change what does not work.',
      ],
      roles: [
        { role: 'Squad', does: 'Takes over the slice, including support for users.' },
        { role: 'Product Owner at the centre', does: 'Decides within the limits, and explains the reasons.' },
        { role: 'Present owner at headquarters', does: 'Shares knowledge, then steps back on the agreed date.' },
        { role: 'Agile coach', does: 'Helps leader pairs with letting go and stepping forward.' },
      ],
      deliverables: [
        'Slice owned at the centre, with proof for each criterion',
        'Lessons for charter, transfer plan and controls',
        'First joint scorecard with results',
      ],
      exit: [
        'The business unit confirms that the slice meets the ownership criteria.',
        'The squad has handled a serious incident alone.',
        'Few decisions within the limits were reversed.',
        'Decision delay is lower than at the start.',
      ],
      risks: [
        { risk: 'Headquarters takes decisions back after the first mistake.', response: 'Agree beforehand which events allow a reversal, and support the squad in all others.' },
        { risk: 'Experts leave before the knowledge has moved.', response: 'Offer them a next role that begins after the transfer, not before it.' },
      ],
    },
    {
      id: 'scale',
      name: 'Scale',
      purpose: 'Transfer further slices in a steady order, and adjust funding, careers and governance to match.',
      weeks: 40,
      entry: [
        'The first slice has been stable for a quarter.',
        'Two more business units have asked for a transfer or agreed to one.',
      ],
      activities: [
        'Plan slices so that only a few transfers run at any time.',
        'Move owned slices from headcount budgets to stable stream funding.',
        'Open global roles at the centre, and prepare successors.',
        'Bring all requests to one front door with one ranking.',
        'End double controls and split squads on fixed dates.',
      ],
      roles: [
        { role: 'Sponsoring executive', does: 'Wins further business units and protects transfer dates.' },
        { role: 'Head of the GCC', does: 'Balances growth, hiring and the health of the site.' },
        { role: 'Group finance director', does: 'Changes the funding model stream by stream.' },
        { role: 'Chapter lead', does: 'Develops product, architecture and leadership skills.' },
      ],
      deliverables: [
        'Order of slices with owners and dates',
        'Stream funding for transferred slices',
        'Global roles and career levels shared by all sites',
        'Single control set accepted by group audit',
      ],
      exit: [
        'Several slices meet the ownership criteria.',
        'Business units plan with the centre as an owner.',
        'Senior roles with group scope exist at the centre.',
        'New transfers follow the standard plan without special help.',
      ],
      risks: [
        { risk: 'Growth in people runs ahead of growth in ownership.', response: 'Tie each hiring round to a named slice.' },
        { risk: 'Important services gather in one city.', response: 'Prepare a second location before the next vital slice moves.' },
      ],
    },
    {
      id: 'sustain',
      name: 'Sustain',
      purpose: 'Keep the partnership healthy, and let the centre lead selected capabilities for the whole group.',
      weeks: 13,
      entry: [
        'Transferred slices are stable, and are funded for the year.',
        'Partnership reviews take place without reminders.',
      ],
      activities: [
        'Repeat the assessment at both sites, and compare the results each half-year.',
        'Refresh the charter when leaders or strategy change.',
        'Review limits, and widen those that have caused no problems.',
        'Lead a few AI or engineering topics for the group.',
      ],
      roles: [
        { role: 'Head of the GCC', does: 'Represents the centre in group strategy.' },
        { role: 'Sponsoring executive', does: 'Introduces new leaders to the charter.' },
        { role: 'Global value stream owner', does: 'Keeps goals and results visible across sites.' },
      ],
      deliverables: [
        'Updated charter and decision limits',
        'Joint scorecard with trends',
        'Plan for capabilities that the centre will lead',
      ],
      exit: [
        'The partnership has survived a change of sponsor.',
        'Business units describe the centre by what it owns.',
        'Both sites start improvements without being asked.',
      ],
      risks: [
        { risk: 'A new executive returns to a view based on cost.', response: 'Let business units present the results themselves.' },
        { risk: 'Key people leave for other centres nearby.', response: 'Keep growth in scope ahead of growth in titles.' },
      ],
    },
  ],
  notes: [
    'Dates for visas, access and legal advice often decide the pace. Ask for them before you set durations.',
    'Do not start a new transfer to rescue a late one. Finish or stop the first.',
  ],
} satisfies Roadmap
