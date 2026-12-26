import type { OrgId, Template } from '@/schema'

export function templateToMarkdown(template: Template, org: OrgId): string {
  const fields = template.fields.map((f) => `## ${f.label}\n\n_${f.guidance}_\n`)
  return [`# ${template.name}\n`, `${template.purpose}\n`, `> ${template.orgNotes[org]}\n`, ...fields].join('\n')
}
