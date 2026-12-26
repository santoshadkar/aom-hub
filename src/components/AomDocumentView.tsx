import { useState } from 'react'
import { documentToMarkdown, type AomDocument, type DocBlock } from '@/lib/aomDocument'
import { downloadText, fileSlug } from '@/lib/download'
import type { OrgId } from '@/schema'

function Facts({ items }: { items: [string, string][] }) {
  return (
    <dl className="divide-y divide-line border-y border-line">
      {items.map(([label, value]) => (
        <div key={label} className="grid gap-x-8 gap-y-1 py-2.5 break-inside-avoid print:py-1 sm:grid-cols-[1fr_2fr] print:grid-cols-[1fr_2fr]">
          <dt className="font-semibold">{label}</dt>
          <dd className="max-w-prose wrap-anywhere whitespace-pre-line">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

function BlockView({ block }: { block: DocBlock }) {
  switch (block.type) {
    case 'text':
      return <p className="max-w-prose">{block.text}</p>
    case 'heading':
      return <h3 className="pt-3 font-bold break-after-avoid print:pt-0">{block.text}</h3>
    case 'list':
      return (
        <ul className="max-w-prose list-disc space-y-1 pl-5 marker:text-accent">
          {block.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      )
    case 'gap':
      return (
        <div className="rounded-md border border-dashed border-control p-4 break-inside-avoid">
          <p className="font-bold">Still open</p>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            {block.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      )
    case 'facts':
      return <Facts items={block.items} />
  }
}

export function AomDocumentView({ doc, org }: { doc: AomDocument; org: OrgId }) {
  const [message, setMessage] = useState('')
  const exportMarkdown = () => {
    const name = fileSlug(doc.title) || 'agile-operating-model'
    downloadText(`${name}-${org}.md`, documentToMarkdown(doc), 'text/markdown')
    setMessage('Exported. Look in your downloads folder.')
  }
  const print = () => {
    // Browsers suggest the page title as the name of the PDF.
    const old = document.title
    document.title = doc.title
    window.print()
    document.title = old
  }
  return (
    <>
      <div className="mt-6 print:hidden">
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={print} className="rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-page hover:opacity-90">
            Print or save as PDF
          </button>
          <button type="button" onClick={exportMarkdown} className="rounded-md border border-control px-4 py-2 text-sm font-medium hover:bg-surface">
            Export as Markdown
          </button>
        </div>
        <p role="status" className="mt-3 text-sm">
          {message}
        </p>
        <p className="mt-1 max-w-prose text-sm text-muted">
          For a PDF, choose &ldquo;Save as PDF&rdquo; as the printer in the window that opens. Everything stays on your
          computer.
        </p>
      </div>

      <article aria-label="Document" className="mt-8 rounded-lg border border-line p-6 sm:p-10 print:mt-0 print:rounded-none print:border-0 print:p-0">
        <h2 className="text-3xl font-bold tracking-tight wrap-anywhere">{doc.title}</h2>
        <div className="mt-6">
          <Facts items={doc.facts} />
        </div>
        {doc.sections.map((s) => (
          <section
            key={s.id}
            aria-labelledby={s.id}
            className={`mt-12 print:mt-7 ${s.newPage ? 'print:mt-0 print:break-before-page' : ''} ${s.keepTogether ? 'print:break-inside-avoid' : ''}`}
          >
            <h2 id={s.id} className="text-xl font-bold text-accent break-after-avoid">
              {s.title}
            </h2>
            <div className="mt-3 space-y-4 print:space-y-2.5">
              {s.blocks.map((b, i) => (
                <BlockView key={i} block={b} />
              ))}
            </div>
          </section>
        ))}
      </article>
    </>
  )
}
