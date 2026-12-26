import type { Canvas } from '@/schema'

export default {
  orgId: 'service',
  title: 'Operating model canvas for a service firm',
  execSummary: [
    'The model on one page: lasting pods serve each client, contracts buy capacity and outcomes, and both companies steer from the same facts.',
    'Each box gives our recommended starting position. Open a component to see the alternatives and what would change the advice.',
  ],
  cells: [
    { componentId: 'vision-strategy-outcomes', position: 'One case for change covering client value and fair margin. Outcome goals shared with each client.' },
    { componentId: 'customers-value-streams', position: 'Flow mapped with the client from request to use. Readiness checked before any promise of pace.' },
    { componentId: 'organisation-team-design', position: 'Pods stay together within an account. Competency pools grow skills but do not assign work.' },
    { componentId: 'roles-decision-rights', position: 'Client Product Owner with authority, a proxy with written limits, and one lead for commercial changes.' },
    { componentId: 'people-capability', position: 'Careers reward pod results and client impact. Learning time is priced into contracts.' },
    { componentId: 'governance', position: 'Joint steering with a common core, live data and guardrails in place of most stage gates.' },
    { componentId: 'funding-commercials', position: 'Pod capacity with outcome goals, free exchange of similar work and fair exit terms.' },
    { componentId: 'portfolio-demand', position: 'Sales and delivery share one pipeline and capacity board. Starts are limited.' },
    { componentId: 'planning-ways-of-working', position: 'A cadence the client can keep. Joint reviews every cycle and a Definition of Done in the contract.' },
    { componentId: 'engineering-excellence', position: 'A portable engineering baseline that each pod brings with it and adapts to the client\'s systems.' },
    { componentId: 'metrics', position: 'Client outcomes and satisfaction beside flow, quality, service levels, margin and rework.' },
    { componentId: 'leadership-culture-change', position: 'Account leaders give early bad news calmly and protect pods from short-term staffing moves.' },
    { componentId: 'tools-data', position: 'One work item model, mapped to each client\'s tool, with agreed ownership of shared data.' },
    { componentId: 'risk-compliance-quality', position: 'Client data kept apart. Evidence produced by daily work and open to the client\'s auditors.' },
    { componentId: 'ai-enablement', position: 'AI used only within each client\'s written consent, with human review and clear rules on IP.' },
  ],
} satisfies Canvas
