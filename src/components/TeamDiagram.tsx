import { useId } from 'react'
import type { Interaction, TeamDiagram as Diagram, TeamKind } from '@/schema'

const WIDTH = 760
const NODE = { w: 210, h: 58 }
const ROW = 128
const TOP = 28

const KIND_LABEL: Record<TeamKind, string> = {
  'stream-aligned': 'Stream-aligned',
  enabling: 'Enabling',
  'complicated-subsystem': 'Complicated subsystem',
  platform: 'Platform',
  outside: 'Outside the teams',
}
const KIND_CLASS: Record<TeamKind, string> = {
  'stream-aligned': 'fill-tint stroke-accent [stroke-width:2]',
  enabling: 'fill-page stroke-accent [stroke-dasharray:2_4] [stroke-width:2]',
  'complicated-subsystem': 'fill-page stroke-accent [stroke-width:4]',
  platform: 'fill-surface stroke-ink [stroke-width:2]',
  outside: 'fill-page stroke-control',
}
const MODE: Record<Interaction, { label: string; dash?: string; width: number }> = {
  collaboration: { label: 'Collaboration', width: 3 },
  'x-as-a-service': { label: 'X-as-a-Service', dash: '9 5', width: 2 },
  facilitating: { label: 'Facilitating', dash: '2 5', width: 2.5 },
}

export function TeamDiagram({ diagram }: { diagram: Diagram }) {
  const captionId = useId()
  const at = new Map<string, { x: number; y: number }>()
  diagram.layers.forEach((layer, row) =>
    layer.nodes.forEach((node, i) =>
      at.set(node.id, { x: (WIDTH / layer.nodes.length) * (i + 0.5), y: TOP + row * ROW }),
    ),
  )
  const height = TOP + (diagram.layers.length - 1) * ROW + NODE.h + 4
  const modes = [...new Set(diagram.links.map((l) => l.mode))]

  return (
    <figure className="mt-6 rounded-lg border border-line p-4 sm:p-6">
      <p className="font-semibold">{diagram.title}</p>
      <div className="mt-4 overflow-x-auto" tabIndex={0} role="group" aria-label={`Diagram: ${diagram.title}`}>
        <svg viewBox={`0 0 ${WIDTH} ${height}`} role="img" aria-label={diagram.title} aria-describedby={captionId} className="w-full max-w-3xl min-w-[640px]">
          {diagram.links.map((l) => {
            const a = at.get(l.from)
            const b = at.get(l.to)
            if (!a || !b) return null
            const [upper, lower] = a.y < b.y ? [a, b] : [b, a]
            return (
              <line
                key={`${l.from}-${l.to}`}
                x1={upper.x}
                y1={upper.y + NODE.h}
                x2={lower.x}
                y2={lower.y}
                className="stroke-muted"
                strokeWidth={MODE[l.mode].width}
                strokeDasharray={MODE[l.mode].dash}
              />
            )
          })}
          {diagram.layers.map((layer, row) => (
            <text key={layer.label} x={4} y={TOP + row * ROW - 12} className="fill-muted text-[13px]">
              {layer.label}
            </text>
          ))}
          {diagram.layers.flatMap((layer) =>
            layer.nodes.map((node) => {
              const p = at.get(node.id)!
              return (
                <g key={node.id} textAnchor="middle">
                  <rect x={p.x - NODE.w / 2} y={p.y} width={NODE.w} height={NODE.h} rx={6} className={KIND_CLASS[node.kind]} />
                  <text x={p.x} y={p.y + 25} className="fill-ink text-[15px] font-semibold">
                    {node.name}
                  </text>
                  <text x={p.x} y={p.y + 44} className="fill-muted text-[12px]">
                    {KIND_LABEL[node.kind]}
                  </text>
                </g>
              )
            }),
          )}
        </svg>
      </div>
      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted" aria-label="Line styles">
        {modes.map((m) => (
          <li key={m} className="flex items-center gap-2">
            <svg width="36" height="6" aria-hidden>
              <line x1="0" y1="3" x2="36" y2="3" className="stroke-muted" strokeWidth={MODE[m].width} strokeDasharray={MODE[m].dash} />
            </svg>
            {MODE[m].label}
          </li>
        ))}
      </ul>
      <figcaption id={captionId} className="mt-4 max-w-prose text-sm text-muted">
        {diagram.description}
      </figcaption>
    </figure>
  )
}
