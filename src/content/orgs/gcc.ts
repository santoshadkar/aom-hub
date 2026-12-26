import type { Org } from '@/schema'

export default {
  id: 'gcc',
  order: 2,
  name: 'GCC (Global Capability Centre)',
  shortName: 'GCC',
  chooseIf: 'You are part of a larger company and build or run capabilities for its business units from another location.',
  tagline: 'Move from cost centre to an owner of capability and value for the parent company.',
  accent: { light: '#8a3a6b', dark: '#e6a3c9' },
} satisfies Org
