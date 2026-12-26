import type { CanvasGroup } from '@/schema'

export const canvasGroups: CanvasGroup[] = [
  { label: 'Direction', componentIds: ['vision-strategy-outcomes', 'customers-value-streams'] },
  { label: 'Organisation', componentIds: ['organisation-team-design', 'roles-decision-rights', 'people-capability'] },
  { label: 'Decisions and money', componentIds: ['governance', 'funding-commercials', 'portfolio-demand'] },
  { label: 'Delivery', componentIds: ['planning-ways-of-working', 'engineering-excellence', 'metrics'] },
  { label: 'Foundations', componentIds: ['leadership-culture-change', 'tools-data', 'risk-compliance-quality', 'ai-enablement'] },
]
