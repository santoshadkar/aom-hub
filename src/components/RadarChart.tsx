const WIDTH = 600
const HEIGHT = 480
const RADIUS = 175
const MAX = 5

export type RadarPoint = { id: string; label: string; value?: number; valueName?: string }

/** One series on a scale of 1 to 5. Show the same values as text next to it. */
export function RadarChart({ points, title }: { points: RadarPoint[]; title: string }) {
  const at = (i: number, value: number): [number, number] => {
    const angle = (i / points.length) * 2 * Math.PI - Math.PI / 2
    const r = (value / MAX) * RADIUS
    return [WIDTH / 2 + r * Math.cos(angle), HEIGHT / 2 + r * Math.sin(angle)]
  }
  const path = (value: (i: number) => number) => points.map((_, i) => at(i, value(i)).map((n) => n.toFixed(1)).join(',')).join(' ')
  // A shape through missing values would suggest scores that nobody gave.
  const complete = points.every((p) => p.value !== undefined)

  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={title} className="mx-auto block h-auto w-full max-w-xl">
      {Array.from({ length: MAX }, (_, i) => i + 1).map((ring) => (
        <polygon key={ring} points={path(() => ring)} fill="none" stroke="var(--line)" strokeWidth={ring === MAX ? 1.5 : 1} />
      ))}
      {points.map((p, i) => {
        const [x, y] = at(i, MAX)
        return <line key={p.id} x1={WIDTH / 2} y1={HEIGHT / 2} x2={x} y2={y} stroke="var(--line)" />
      })}
      {complete && (
        <polygon points={path((i) => points[i]!.value!)} fill="var(--accent)" fillOpacity={0.15} stroke="var(--accent)" strokeWidth={2} strokeLinejoin="round" />
      )}
      {Array.from({ length: MAX }, (_, i) => i + 1).map((ring) => (
        <text key={ring} x={WIDTH / 2 + 5} y={HEIGHT / 2 - (ring / MAX) * RADIUS + 14} fontSize={13} fill="var(--muted)">
          {ring}
        </text>
      ))}
      {points.map((p, i) => {
        const [x, y] = at(i, MAX + 0.55)
        const side = Math.abs(x - WIDTH / 2) < 12 ? 'middle' : x > WIDTH / 2 ? 'start' : 'end'
        return (
          <text key={p.id} x={x} y={y} fontSize={18} textAnchor={side} dominantBaseline="middle" fill="var(--ink)">
            {p.label}
          </text>
        )
      })}
      {points.map((p, i) => {
        if (p.value === undefined) return null
        const [x, y] = at(i, p.value)
        return (
          <g key={p.id}>
            <circle cx={x} cy={y} r={5} fill="var(--accent)" stroke="var(--page)" strokeWidth={2} />
            {/* A larger invisible target makes the tooltip easy to reach. */}
            <circle cx={x} cy={y} r={14} fill="transparent">
              <title>{`${p.label}: ${p.value}${p.valueName ? `, ${p.valueName}` : ''}`}</title>
            </circle>
          </g>
        )
      })}
    </svg>
  )
}
