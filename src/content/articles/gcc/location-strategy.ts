import type { Article } from '@/schema'

export default {
  orgId: 'gcc',
  slug: 'location-strategy',
  order: 2,
  navTitle: 'Location strategy',
  title: 'Where should the centre grow?',
  execSummary: [
    'Most location decisions are made once, on cost, and then last for many years. Skills, shared hours, stability and room for ownership usually matter more after the first year.',
    'We recommend building one location that is strong enough to own complete slices, and opening a second one only for a clear reason, such as continuity of vital services.',
  ],
  sections: [
    { id: 'when', heading: 'When to ask the question', blocks: [
      { type: 'list', items: [
        'Before the first site opens, or before a large hiring round.',
        'When a vital service would stop if one city were cut off.',
        'When important skills cannot be found, or people leave faster than teams can settle.',
        'When a business unit moves to another region and shared hours disappear.',
        'After a merger that leaves the group with several small sites.',
      ] },
    ] },
    { id: 'criteria', heading: 'What to compare', blocks: [
      { type: 'table', caption: 'Compare locations on evidence, and give each criterion a weight before you look at the results', columns: ['Criterion', 'Find out', 'Warning sign'], rows: [
        ['Skills', 'How many people have the skills for the slices you want to own, including product and architecture', 'Only junior engineers are easy to hire'],
        ['Room for ownership', 'Whether experienced leaders live there or would move there', 'Every senior role would have to be filled from abroad'],
        ['Shared hours', 'Hours in common with the business units, in summer and in winter', 'A normal day has no common hour with your main partner'],
        ['Stability of teams', 'Why people change jobs in that market, and how many similar centres are nearby', 'Neighbours compete for the same few skills'],
        ['Law and data', 'Rules on employment, data transfer, tax and foreign ownership', 'The data for your main slice may not be read from there'],
        ['Continuity', 'Power, network, transport, natural hazards and political risk', 'Both of your sites depend on the same region'],
        ['Total cost', 'Salaries, space, travel, taxes, management and the cost of people leaving', 'The comparison stops at salary'],
        ['Existing presence', 'Offices, partners and knowledge that the group already has', 'A new legal entity is needed for a small team'],
      ] },
    ] },
    { id: 'options', heading: 'The main options', blocks: [
      { type: 'definitions', items: [
        { term: 'One strong location', detail: 'Easiest for culture, leadership and complete squads. The whole centre depends on one city and one labour market.' },
        { term: 'A main location and a smaller second one', detail: 'Protects vital services and widens the choice of skills. The second site needs its own purpose and leaders, or it becomes an outpost.' },
        { term: 'Several equal locations', detail: 'Gives access to many markets. Coordination grows quickly, and each site may stay too small to own anything.' },
        { term: 'One location with remote members', detail: 'Reaches people who cannot move. Works only if every meeting and decision is designed for remote members too.' },
      ] },
    ] },
    { id: 'recommendation', heading: 'Our recommendation', blocks: [
      { type: 'prose', paragraphs: [
        'Start with one location, and let it reach the point where several squads own complete slices. Then add a second location if continuity or skills require it, and give it whole squads with slices of their own from the first day.',
        'Never divide a squad between two cities to fill seats. It brings back the handoffs that the operating model is trying to remove.',
      ] },
      { type: 'list', items: [
        'If a regulator demands a second recovery site: plan both locations from the beginning.',
        'If business units sit in very different time zones: choose the second location for shared hours, and give each site the units it can reach.',
        'If the group already owns a small site: ask first whether it could own a slice, before you close it or open another.',
      ] },
    ] },
    { id: 'steps', heading: 'How to decide', blocks: [
      { type: 'list', items: [
        'Write down which slices the centre should own in three years, and which skills they need.',
        'Agree on the criteria and their weights with the sponsor, finance, HR and risk, before anyone names a city.',
        'Collect facts for three or four locations. Speak with companies and people who work there.',
        'Compare total cost over several years, including the cost of people leaving and of setting up.',
        'Ask tax, legal and data protection advisers to look for reasons that would stop each option.',
        'Send a small team to work there for a few weeks before you commit.',
        'Record the decision, the reasons and the signs that would make you think again. Review them once a year.',
      ] },
      { type: 'prose', paragraphs: [
        'The location scorecard on the Templates page of this tab holds the criteria, weights and findings.',
      ] },
    ] },
    { id: 'india', heading: 'If you are in India', blocks: [
      { type: 'prose', paragraphs: [
        'Compare cities and not only the country. Skills, commuting, competition between centres, holidays and some employment rules differ by state. Incentives and special zones change over time, so ask local advisers what applies on the day you decide.',
      ] },
    ] },
    { id: 'mistakes', heading: 'Common mistakes', blocks: [
      { type: 'definitions', items: [
        { term: 'The cheapest city wins', detail: 'Savings on salary disappear when teams cannot settle. Compare the cost of a finished result, not of a seat.' },
        { term: 'A site without a purpose', detail: 'The second location receives leftover work. Give it a named slice and a leader with authority, or do not open it.' },
        { term: 'Leaders choose their home town', detail: 'Agree on the weights first, and publish the comparison to the sponsor.' },
        { term: 'Two sites, one weakness', detail: 'Both locations share a power grid, a network or a flood area. Check this before you call the second one a backup.' },
      ] },
    ] },
  ],
  sourceIds: [],
} satisfies Article
