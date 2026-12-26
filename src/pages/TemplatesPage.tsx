import { Link, useLoaderData } from 'react-router'
import { useOrg } from '@/components/OrgLayout'
import { TemplateCard } from '@/components/TemplateCard'
import { PageTitle } from '@/components/ui'
import { getComponentDef } from '@/lib/content'
import { TEMPLATES } from '@/lib/templates'
import type { ComponentContent } from '@/schema'

export function TemplatesPage() {
  const contents = useLoaderData() as ComponentContent[]
  const org = useOrg()
  // In the order of the components that use them, so related templates stand together.
  const templates = [...new Set(contents.flatMap((c) => c.templateIds))].flatMap((id) => TEMPLATES.find((t) => t.id === id) ?? [])
  return (
    <>
      <PageTitle documentTitle={`Templates, ${org.shortName}`}>Templates</PageTitle>
      <p className="mt-5 max-w-2xl text-lg text-muted">
        {templates.length} templates with guidance for a {org.name} organisation. Copy one or download it, then fill it in
        with your team.
      </p>
      <ul className="mt-10 space-y-6">
        {templates.map((t) => (
          <li key={t.id} id={t.id}>
            <TemplateCard template={t} org={org.id} />
            <p className="mt-2 text-sm text-muted">
              Used in{' '}
              {contents
                .filter((c) => c.templateIds.includes(t.id))
                .map((c, i) => (
                  <span key={c.componentId}>
                    {i > 0 && ', '}
                    <Link className="link" to={`/${org.id}/components/${c.componentId}`}>
                      {getComponentDef(c.componentId)?.name}
                    </Link>
                  </span>
                ))}
            </p>
          </li>
        ))}
      </ul>
    </>
  )
}
