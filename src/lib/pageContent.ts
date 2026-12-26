/** Content of the canvas, roles, cadence, metrics and risks pages. Import it only from pages that load on demand. */
import type { Cadence, Canvas, OrgMetrics, Raci, RiskPage, SharedMetric } from '@/schema'
import { sharedMetrics } from '@/content/metrics/shared'
import { values, type Module } from './content'

export const CANVASES: Canvas[] = values(
  import.meta.glob<Module<Canvas>>('../content/canvas/*.ts', { eager: true }),
)
export const RACIS: Raci[] = values(import.meta.glob<Module<Raci>>('../content/raci/*.ts', { eager: true }))

export const CADENCES: Cadence[] = values(import.meta.glob<Module<Cadence>>('../content/cadence/*.ts', { eager: true }))
export const SHARED_METRICS: SharedMetric[] = sharedMetrics
export const ORG_METRICS: OrgMetrics[] = values(
  import.meta.glob<Module<OrgMetrics>>(['../content/metrics/*.ts', '!../content/metrics/shared.ts'], { eager: true }),
)

export const RISK_PAGES: RiskPage[] = values(import.meta.glob<Module<RiskPage>>('../content/risks/*.ts', { eager: true }))

export const getRiskPage = (org: string | undefined) => RISK_PAGES.find((r) => r.orgId === org)
export const getCadence = (org: string | undefined) => CADENCES.find((c) => c.orgId === org)
export const getOrgMetrics = (org: string | undefined) => ORG_METRICS.find((m) => m.orgId === org)
export const getCanvas = (org: string | undefined) => CANVASES.find((c) => c.orgId === org)
export const getRaci = (org: string | undefined) => RACIS.find((r) => r.orgId === org)
