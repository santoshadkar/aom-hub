import type { Org } from '@/schema'

export default {
  id: 'service',
  order: 1,
  name: 'Service-based',
  shortName: 'Service',
  chooseIf: 'External clients pay you to deliver work under a contract or statement of work.',
  tagline: 'Deliver client value predictably, across many contracts, while protecting margin.',
  accent: { light: '#1b5a9c', dark: '#8abbf0' },
} satisfies Org
