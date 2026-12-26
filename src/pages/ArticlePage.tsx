import { useLoaderData } from 'react-router'
import { useOrg } from '@/components/OrgLayout'
import { SourceList } from '@/components/SourceList'
import { BulletList, DataTable, DefinitionRows, ExecSummary, PageTitle, Section, WithContents } from '@/components/ui'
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
      return <DataTable caption={block.caption} columns={block.columns} rows={block.rows} />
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
