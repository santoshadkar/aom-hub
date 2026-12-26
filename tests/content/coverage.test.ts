import { describe, expect, it } from 'vitest'
import { ARTICLES, loadComponentsOf, ORGS } from '@/lib/content'
import { TEMPLATES } from '@/lib/templates'
import type { OrgId } from '@/schema'

/**
 * Topics that the portal promises, and where each one must be found. A schema can check that a page is complete, but
 * not that a topic is missing from it.
 */
const IN_EVERY_TAB: [topic: string, componentId: string, pattern: RegExp][] = [
  ['guiding principles', 'vision-strategy-outcomes', /principles/i],
  ['cognitive load', 'organisation-team-design', /cognitive load/i],
  ['escalation paths', 'governance', /escalat/i],
  ['WSJF or cost of delay', 'portfolio-demand', /WSJF|cost of delay/i],
  ['Definition of Done', 'planning-ways-of-working', /Definition of Done/],
  ['test automation', 'engineering-excellence', /automat\w+ (build|test)|tests/i],
  ['skills', 'people-capability', /skills matrix|skills needed|skills plan/i],
  ['psychological safety', 'leadership-culture-change', /psychological safety/i],
  ['handling resistance', 'leadership-culture-change', /handling resistance/i],
  ['work item hierarchy', 'tools-data', /hierarchy/i],
  ['segregation of duties or review', 'risk-compliance-quality', /segregation of duties|separate author|review by a colleague/i],
  ['continuity', 'risk-compliance-quality', /continuity/i],
  ['AI by role', 'ai-enablement', /AI by role/],
  ['effect of AI on team size and skills', 'ai-enablement', /team size and skills/i],
]
const articleOf = (org: OrgId, slug: string) => ARTICLES.find((a) => a.orgId === org && a.slug === slug)

describe('promised topics', async () => {
  const contents = Object.fromEntries(await Promise.all(ORGS.map(async (o) => [o.id, (await loadComponentsOf(o.id))!] as const)))
  for (const org of ORGS)
    it.each(IN_EVERY_TAB)(`${org.id}: %s`, (_, id, pattern) => {
      expect(JSON.stringify(contents[org.id]!.find((c) => c.componentId === id))).toMatch(pattern)
    })

  it('has the topics that belong to one type only', () => {
    expect(articleOf('service', 'client-readiness')).toBeDefined()
    expect(articleOf('gcc', 'location-strategy')).toBeDefined()
    for (const id of ['client-readiness-assessment', 'location-scorecard', 'agile-contract-checklist', 'hq-gcc-partnership-charter'])
      expect(TEMPLATES.some((t) => t.id === id), id).toBe(true)
  })
})
