import type { Canvas } from '@/schema'

export default {
  orgId: 'product',
  title: 'Operating model canvas for a product company',
  execSummary: [
    'The model on one page: lasting teams own customer problems, leaders manage a few bets, and platforms and guardrails make frequent release safe.',
    'Read it from the top. If direction or team boundaries are unclear, improvements in the lower rows will bring little.',
  ],
  cells: [
    { componentId: 'vision-strategy-outcomes', position: 'A clear strategy with three to five bets. Teams propose their own quarterly OKRs.' },
    { componentId: 'customers-value-streams', position: 'Weekly customer contact in each team, and a short path from insight to use.' },
    { componentId: 'organisation-team-design', position: 'Lasting teams by customer journey, with a small platform group run as an internal product.' },
    { componentId: 'roles-decision-rights', position: 'Product, design and engineering leads decide together. Leaders publish the few choices they reserve.' },
    { componentId: 'people-capability', position: 'Parallel growth paths for experts and managers, with craft communities across teams.' },
    { componentId: 'governance', position: 'Automatic release guardrails, open written decisions and a quarterly review of bets.' },
    { componentId: 'funding-commercials', position: 'Teams funded for the year, new bets funded in stages, and capacity kept for technical health.' },
    { componentId: 'portfolio-demand', position: 'No more than five active bets. Every request gets an honest answer.' },
    { componentId: 'planning-ways-of-working', position: 'Discovery and delivery run side by side. Teams choose sprints or flow to suit their work.' },
    { componentId: 'engineering-excellence', position: 'Small changes released continuously behind switches, with architecture that keeps teams independent.' },
    { componentId: 'metrics', position: 'Adoption, activation, retention and revenue impact, balanced by delivery and team health.' },
    { componentId: 'leadership-culture-change', position: 'Leaders ask what was learned, stop weak bets without blame and explain their reasons.' },
    { componentId: 'tools-data', position: 'Shared definitions for product data, and as little process in the work tool as teams need.' },
    { componentId: 'risk-compliance-quality', position: 'Privacy and security designed in, with stricter control only for the sensitive parts.' },
    { componentId: 'ai-enablement', position: 'AI in the product and in daily work, each tested on real tasks and reviewed by people.' },
  ],
} satisfies Canvas
