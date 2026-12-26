import type { Source } from '@/schema'
import { sources } from '@/content/sources'

export const SOURCES: Source[] = sources
export const getSource = (id: string) => SOURCES.find((s) => s.id === id)
