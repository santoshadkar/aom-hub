import { Check, Copy, Download } from 'lucide-react'
import { useState } from 'react'
import { downloadText } from '@/lib/download'
import { templateToMarkdown } from '@/lib/templateMarkdown'
import type { OrgId, Template } from '@/schema'

export function TemplateCard({ template, org }: { template: Template; org: OrgId }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')

  async function copy() {
    try {
      await navigator.clipboard.writeText(templateToMarkdown(template, org))
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <details className="group rounded-lg border border-line">
      <summary className="cursor-pointer p-5">
        <span className="font-semibold">{template.name}</span>
        <span className="mt-1 block max-w-prose text-muted">{template.purpose}</span>
      </summary>
      <div className="border-t border-line p-5">
        <p className="max-w-prose">{template.orgNotes[org]}</p>
        <dl className="mt-5 space-y-4">
          {template.fields.map((f) => (
            <div key={f.label}>
              <dt className="font-semibold">{f.label}</dt>
              <dd className="max-w-prose text-muted">{f.guidance}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={copy}
            className="flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-page hover:opacity-90"
          >
            {status === 'copied' ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
            Copy as Markdown
          </button>
          <button
            type="button"
            onClick={() => downloadText(`${template.id}-${org}.md`, templateToMarkdown(template, org), 'text/markdown')}
            className="flex items-center gap-2 rounded-md border border-control px-4 py-2 text-sm font-medium hover:bg-surface"
          >
            <Download size={16} aria-hidden />
            Download
          </button>
          <p role="status" className="text-sm text-muted">
            {status === 'copied' && 'Copied. Paste it into your document or wiki.'}
            {status === 'failed' && 'Your browser blocked copying. Select the text above and copy it instead.'}
          </p>
        </div>
      </div>
    </details>
  )
}
