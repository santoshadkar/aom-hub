import type { MaturityLevel } from '@/schema'

export const maturityLevels: MaturityLevel[] = [
  { level: 1, name: 'Starting', meaning: 'It depends on individuals, and results are left to chance.' },
  { level: 2, name: 'Developing', meaning: 'Some people try a better way, but it is not yet dependable.' },
  { level: 3, name: 'Established', meaning: 'Most teams work this way, although pressure can still undo it.' },
  { level: 4, name: 'Effective', meaning: 'It holds under pressure, and decisions rely on it.' },
  { level: 5, name: 'Adaptive', meaning: 'It is improved regularly with evidence, by the people who use it.' },
]
