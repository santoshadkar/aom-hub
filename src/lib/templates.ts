import type { Template } from '@/schema'
import { values, type Module } from './content'

export const TEMPLATES: Template[] = values(
  import.meta.glob<Module<Template>>('../content/templates/*.ts', { eager: true }),
)

export const getTemplate = (id: string) => TEMPLATES.find((t) => t.id === id)
