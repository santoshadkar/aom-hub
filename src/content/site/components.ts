import type { ComponentDef } from '@/schema'

export const componentDefs: ComponentDef[] = [
  { id: 'vision-strategy-outcomes', order: 1, name: 'Vision, strategy and outcomes', short: 'Vision', summary: 'Why the organisation is changing, what it wants to achieve and the principles that guide choices.' },
  { id: 'customers-value-streams', order: 2, name: 'Customers and value streams', short: 'Customers', summary: 'Who is served, how value reaches them and what is offered as a service or product.' },
  { id: 'organisation-team-design', order: 3, name: 'Organisation and team design', short: 'Teams', summary: 'How people are grouped into teams, what each team owns and how teams work with each other.' },
  { id: 'roles-decision-rights', order: 4, name: 'Roles, accountabilities and decision rights', short: 'Roles', summary: 'Who is accountable for what, who decides, and how existing roles map to new ones.' },
  { id: 'governance', order: 5, name: 'Governance', short: 'Governance', summary: 'The forums, escalation paths and lean guardrails that keep work safe without slowing it down.' },
  { id: 'funding-commercials', order: 6, name: 'Funding and commercials', short: 'Funding', summary: 'How money is budgeted, how capacity is allocated and how contracts support agile delivery.' },
  { id: 'portfolio-demand', order: 7, name: 'Portfolio and demand management', short: 'Portfolio', summary: 'How demand arrives, how it is prioritised and how much work is allowed in progress.' },
  { id: 'planning-ways-of-working', order: 8, name: 'Planning and ways of working', short: 'Planning', summary: 'The planning rhythm, team cadence, Definition of Done and working agreements.' },
  { id: 'engineering-excellence', order: 9, name: 'Engineering and technical excellence', short: 'Engineering', summary: 'The technical practices that make small, frequent and safe releases possible.' },
  { id: 'metrics', order: 10, name: 'Metrics', short: 'Metrics', summary: 'The outcome, flow, quality, delivery and team health measures used to improve the system.' },
  { id: 'people-capability', order: 11, name: 'People and capability', short: 'People', summary: 'Career paths, skills, performance and reward, coaching and communities of practice.' },
  { id: 'leadership-culture-change', order: 12, name: 'Leadership, culture and change', short: 'Leadership', summary: 'The leadership behaviours, communication and support that make the change last.' },
  { id: 'tools-data', order: 13, name: 'Tools and data', short: 'Tools', summary: 'Work item hierarchy, workflow standards, dashboards and ownership of the data behind them.' },
  { id: 'risk-compliance-quality', order: 14, name: 'Risk, compliance and quality', short: 'Risk', summary: 'Audit evidence, segregation of duties, data privacy and continuity, built into daily work.' },
  { id: 'ai-enablement', order: 15, name: 'AI enablement', short: 'AI', summary: 'Where AI helps each role, where a person must review, and the guardrails for data and IP.' },
]
