import { useLoaderData } from 'react-router'
import { useOrg } from '@/components/OrgLayout'
import { BulletList, DefinitionRows, ExecSummary, PageTitle, Section, SourceList, WithContents } from '@/components/ui'
import type { Article, Block } from '@/schema'

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'prose':
      return (
        <div className="max-w-prose space-y-4">
          {block.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      )
    case 'list':
      return <BulletList items={block.items} />
    case 'definitions':
      return <DefinitionRows items={block.items} />
    case 'table':
      return (
        <div className="overflow-x-auto" tabIndex={0} role="group" aria-label={block.caption}>
          <table className="w-full min-w-[36rem] border-collapse text-left">
            <caption className="pb-3 text-left text-muted">{block.caption}</caption>
            <thead>
              <tr className="border-b-2 border-accent">
                {block.columns.map((c) => (
                  <th key={c} scope="col" className="py-2 pr-6 font-semibold">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map(([head, ...cells]) => (
                <tr key={head} className="border-b border-line align-top">
                  <th scope="row" className="py-3 pr-6 font-semibold">
                    {head}
                  </th>
                  {cells.map((cell) => (
                    <td key={cell} className="py-3 pr-6">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
  }
}

export function ArticlePage() {
  const article = useLoaderData() as Article
  const org = useOrg()
  return (
    <article>
      <PageTitle documentTitle={`${article.navTitle}, ${org.shortName}`}>{article.title}</PageTitle>
      <ExecSummary paragraphs={article.execSummary} />
      <WithContents items={article.sections.map((s) => ({ id: s.id, label: s.heading }))}>
        {article.sections.map((s) => (
          <Section key={s.id} id={s.id} title={s.heading}>
            <div className="space-y-6">
              {s.blocks.map((b, i) => (
                <BlockView key={i} block={b} />
              ))}
            </div>
          </Section>
        ))}
        {article.sourceIds.length > 0 && (
          <Section id="sources" title="Sources">
            <SourceList ids={article.sourceIds} />
          </Section>
        )}
      </WithContents>
    </article>
  )
}
