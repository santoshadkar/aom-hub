import type { Comparison, Hybrid } from '@/schema'

export const comparison: Comparison = {
  heading: 'The three types side by side',
  intro: 'The same word, such as "customer" or "budget", means something different in each type. These differences decide which advice will work.',
  rows: [
    { dimension: 'Primary goal', service: 'Client value, predictable delivery and a healthy margin', gcc: 'Growth from cost centre to owner of capability and value', product: 'Customer outcomes, growth and retention' },
    { dimension: 'Customer', service: 'External clients', gcc: 'Business units of the parent company', product: 'Users and buyers' },
    { dimension: 'Structure', service: 'Pods for accounts, supported by shared competency pools', gcc: 'Tribes and squads that follow global value streams', product: 'Lasting cross-functional product teams' },
    { dimension: 'Funding', service: 'Fixed price, time and material, managed service or outcome-based', gcc: 'Annual cost budget, moving to value stream funding', product: 'Product or value stream funding, tied to outcomes' },
    { dimension: 'Governance', service: 'Contract, service levels and joint steering with the client', gcc: 'Dual reporting, with global and local forums and group controls', product: 'Portfolio review of OKRs and product bets' },
    { dimension: 'Product ownership', service: 'Often with the client, supported by a proxy', gcc: 'Often at headquarters, with a path to local ownership', product: 'In-house product management' },
    { dimension: 'Main constraints', service: 'Billability, client maturity, bench and scope change', gcc: 'Time zones, slow decisions, handoffs and culture', product: 'Scaling, technical debt, and discovery competing with delivery' },
    { dimension: 'Topics found only here', service: 'Agile contracts, variation between clients, client readiness', gcc: 'Maturity stages, headquarters partnership, choice of location', product: 'Continuous discovery, experiments and platform teams' },
    { dimension: 'Measures to add', service: 'Service levels, client satisfaction, margin and rework', gcc: 'Value to the parent company, ownership share and attrition', product: 'Adoption, activation, retention and revenue impact' },
  ],
}

export const hybrids: Hybrid[] = [
  {
    id: 'service-with-product',
    name: 'A service firm with its own product',
    situation: 'The firm earns most of its income from client work. Out of that work grew a product, which now needs steady investment while clients ask for the same people.',
    startWith: 'service',
    startWhy: 'Client contracts pay the salaries and set the limits. The product team is the exception that needs protection.',
    borrow: [
      { componentId: 'funding-commercials', orgId: 'product', why: 'Fund the product from its own budget and in stages, not from hours left over between projects.' },
      { componentId: 'organisation-team-design', orgId: 'product', why: 'Keep a lasting product team that cannot be moved to a client in a busy month.' },
      { componentId: 'customers-value-streams', orgId: 'product', why: 'Listen to the wider market, because one large client can easily shape the product for itself.' },
      { componentId: 'metrics', orgId: 'product', why: 'Judge the product by adoption and retention. Utilisation would make it look like a loss from the first day.' },
    ],
    tensions: [
      'The best people are wanted by both sides, and the client who pays today usually wins.',
      'Clients may ask for special features, or for ownership of code that belongs to the product.',
      'Sales staff who are paid on projects have little reason to sell a subscription.',
    ],
    firstStep: 'Give the product a named owner, a team that is not billable and a yearly budget. Write down who may move people out of it.',
  },
  {
    id: 'vendor-in-gcc',
    name: 'A service vendor working inside a GCC',
    situation: 'A capability centre uses people from one or more service firms beside its own employees. The work belongs to the parent company, and the people have different employers.',
    startWith: 'gcc',
    startWhy: 'The centre owns the slice and answers to the business units. The vendor supports that ownership and should not replace it.',
    borrow: [
      { componentId: 'funding-commercials', orgId: 'service', why: 'Buy team capacity or results. Contracts for single people recreate the staffing model that you want to leave.' },
      { componentId: 'roles-decision-rights', orgId: 'service', why: 'Make clear who may give direction to vendor staff, and who may change the terms.' },
      { componentId: 'ai-enablement', orgId: 'service', why: 'Agree in the contract which AI tools vendor staff may use with the data of the parent company.' },
      { componentId: 'risk-compliance-quality', orgId: 'service', why: 'Cover access, confidentiality and the return of knowledge when the contract ends.' },
    ],
    tensions: [
      'Mixed squads work best when everybody is treated alike, while employment law may require a visible difference.',
      'Important knowledge can settle with the vendor, and leave when the contract does.',
      'The vendor earns more when more people are placed. The centre wants more value from fewer handoffs.',
    ],
    firstStep: 'List the knowledge that only vendor staff hold today. Pair each item with an employee, and set a date for the check. Ask counsel about the rules for joint teams.',
  },
  {
    id: 'gcc-with-external-customers',
    name: 'A GCC that also serves outside customers',
    situation: 'A capability centre has become so good at something that the parent company wants to sell it to others. Internal and external customers now compete for the same squads.',
    startWith: 'gcc',
    startWhy: 'The parent company is still the main customer and the owner. External work is a new line that must not weaken the first one.',
    borrow: [
      { componentId: 'vision-strategy-outcomes', orgId: 'product', why: 'Treat the offer as a product bet, with stated beliefs and a date on which it can be stopped.' },
      { componentId: 'funding-commercials', orgId: 'service', why: 'Learn how contracts, service levels and prices work with customers who can leave.' },
      { componentId: 'risk-compliance-quality', orgId: 'service', why: 'Separate the data of outside customers from the data of the group.' },
    ],
    tensions: [
      'Business units may fear that their own requests will now take second place.',
      'Prices, tax and liability work differently with outside customers, and need specialist advice.',
    ],
    firstStep: 'Test the offer with one friendly outside customer and a small separate squad, before you announce it widely.',
  },
]
