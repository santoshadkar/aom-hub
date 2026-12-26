import type { ComponentDef } from '@/schema'

export const componentDefs: ComponentDef[] = [
  { id: 'vision-strategy-outcomes', order: 1, name: 'Vision, strategy and outcomes', summary: 'Why the organisation is changing, what it wants to achieve and the principles that guide choices.' },
  { id: 'customers-value-streams', order: 2, name: 'Customers and value streams', summary: 'Who is served, how value reaches them and what is offered as a service or product.' },
  { id: 'organisation-team-design', order: 3, name: 'Organisation and team design', summary: 'How people are grouped into teams, what each team owns and how teams work with each other.' },
  { id: 'roles-decision-rights', order: 4, name: 'Roles, accountabilities and decision rights', summary: 'Who is accountable for what, who decides, and how existing roles map to new ones.' },
  { id: 'governance', order: 5, name: 'Governance', summary: 'The forums, escalation paths and lean guardrails that keep work safe without slowing it down.' },
  { id: 'funding-commercials', order: 6, name: 'Funding and commercials', summary: 'How money is budgeted, how capacity is allocated and how contracts support agile delivery.' },
  { id: 'portfolio-demand', order: 7, name: 'Portfolio and demand management', summary: 'How demand arrives, how it is prioritised and how much work is allowed in progress.' },
  { id: 'planning-ways-of-working', order: 8, name: 'Planning and ways of working', summary: 'The planning rhythm, team cadence, Definition of Done and working agreements.' },
  { id: 'engineering-excellence', order: 9, name: 'Engineering and technical excellence', summary: 'The technical practices that make small, frequent and safe releases possible.' },
  { id: 'metrics', order: 10, name: 'Metrics', summary: 'The outcome, flow, quality, delivery and team health measures used to improve the system.' },
  { id: 'people-capability', order: 11, name: 'People and capability', summary: 'Career paths, skills, performance and reward, coaching and communities of practice.' },
  { id: 'leadership-culture-change', order: 12, name: 'Leadership, culture and change', summary: 'The leadership behaviours, communication and support that make the change last.' },
  { id: 'tools-data', order: 13, name: 'Tools and data', summary: 'Work item hierarchy, workflow standards, dashboards and ownership of the data behind them.' },
  { id: 'risk-compliance-quality', order: 14, name: 'Risk, compliance and quality', summary: 'Audit evidence, segregation of duties, data privacy and continuity, built into daily work.' },
  { id: 'ai-enablement', order: 15, name: 'AI enablement', summary: 'Where AI helps each role, where a person must review, and the guardrails for data and IP.' },
]
