import { DataTable } from '@/components/ui'
import { COMPARISON } from '@/lib/comparison'
import { ORGS } from '@/lib/content'

export function ComparisonTable() {
  return (
    <DataTable
      caption="Main differences between the three organisation types"
      columns={['Dimension', ...ORGS.map((o) => o.name)]}
      rows={COMPARISON.rows.map((r) => [r.dimension, ...ORGS.map((o) => r[o.id])])}
    />
  )
}
