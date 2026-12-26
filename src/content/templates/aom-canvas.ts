import type { Template } from '@/schema'

export default {
  id: 'aom-canvas',
  name: 'AOM canvas',
  purpose: 'Puts the whole operating model on one page. Write one or two sentences in each box, and mark what is still undecided.',
  fields: [
    { label: 'Scope and date', guidance: 'Which part of the organisation this covers, who agreed it and when it will be reviewed.' },
    { label: 'Vision, strategy and outcomes', guidance: 'Why you are changing, and the few results that will show success.' },
    { label: 'Customers and value streams', guidance: 'Who you serve, and the main flow of value from request to use.' },
    { label: 'Organisation and team design', guidance: 'How teams are formed, what each one owns and how long they stay together.' },
    { label: 'Roles and decision rights', guidance: 'Who decides on priorities, solutions, people and money.' },
    { label: 'People and capability', guidance: 'How people grow, and which skills matter most in the next year.' },
    { label: 'Governance', guidance: 'The few forums you keep, and the guardrails that replace approvals.' },
    { label: 'Funding and commercials', guidance: 'How money reaches teams, and what contracts or budgets reward.' },
    { label: 'Portfolio and demand', guidance: 'How requests arrive, who ranks them and how many may be open.' },
    { label: 'Planning and ways of working', guidance: 'The planning rhythm, the team cadence and the meaning of done.' },
    { label: 'Engineering excellence', guidance: 'The practices that make small, frequent and safe releases possible.' },
    { label: 'Metrics', guidance: 'The handful of measures you will use to improve, and never to rank people.' },
    { label: 'Leadership, culture and change', guidance: 'Two or three behaviours that leaders will show, and how you will support people.' },
    { label: 'Tools and data', guidance: 'The common tools, and who owns the most important data.' },
    { label: 'Risk, compliance and quality', guidance: 'The controls that matter, and where their evidence is created.' },
    { label: 'AI enablement', guidance: 'Where AI may help, what is forbidden and who reviews the results.' },
    { label: 'Undecided', guidance: 'Open choices, each with a person and a date.' },
  ],
  orgNotes: {
    service: 'Prepare one canvas for each major client and fill it in together. Keep margin and staffing details in an internal copy.',
    gcc: 'Complete it in a session with both sites. Mark every box in which headquarters and the centre see things differently.',
    product: 'Begin with the direction row. If you cannot fill it in, spend your time there before you change teams.',
  },
} satisfies Template
