import type { ValueStream } from '@/schema'

/** A table whose last column draws each step to scale, so every value is also readable as text. */
export function ValueStreamTimeline({ stream }: { stream: ValueStream }) {
  const total = stream.steps.reduce((sum, s) => sum + s.wait + s.active, 0)
  const active = stream.steps.reduce((sum, s) => sum + s.active, 0)
  const share = (n: number) => `${(n / total) * 100}%`
  const starts = stream.steps.map((_, i) => stream.steps.slice(0, i).reduce((sum, s) => sum + s.wait + s.active, 0))

  return (
    <figure className="mt-6 rounded-lg border border-line p-4 sm:p-6">
      <p className="font-semibold">{stream.title}</p>
      <p className="mt-1 text-muted">
        {total} {stream.unit} in total, {active} of them active. Illustrative timings.
      </p>
      <ul className="mt-3 flex flex-wrap gap-x-6 text-sm text-muted" aria-label="Bar colours">
        <li className="flex items-center gap-2">
          <span aria-hidden className="h-3 w-6 rounded-sm bg-control/45 forced-color-adjust-none" /> Waiting before the step
        </li>
        <li className="flex items-center gap-2">
          <span aria-hidden className="h-3 w-6 rounded-sm bg-accent forced-color-adjust-none" /> Active work
        </li>
      </ul>
      <div className="mt-4 overflow-x-auto" tabIndex={0} role="group" aria-label={`Timeline: ${stream.title}`}>
        <table className="w-full min-w-[40rem] text-left text-sm">
          <thead>
            <tr className="border-b border-line text-muted">
              <th scope="col" className="py-2 pr-4 font-medium">Step</th>
              <th scope="col" className="py-2 pr-4 text-right font-medium">Waiting</th>
              <th scope="col" className="py-2 pr-6 text-right font-medium">Active</th>
              <th scope="col" className="w-1/2 py-2 font-medium">Elapsed time, to scale</th>
            </tr>
          </thead>
          <tbody>
            {stream.steps.map((s, i) => (
              <tr key={s.name} className="border-b border-line">
                <th scope="row" className="py-2 pr-4 font-semibold">
                  {s.name}
                  <span className="block font-normal text-muted">{s.owner}</span>
                </th>
                <td className="py-2 pr-4 text-right tabular-nums">{s.wait}</td>
                <td className="py-2 pr-6 text-right tabular-nums">{s.active}</td>
                <td className="py-2">
                  <div aria-hidden className="flex h-4 gap-0.5" style={{ paddingLeft: share(starts[i] ?? 0) }}>
                    {s.wait > 0 && <span className="rounded-sm bg-control/45 forced-color-adjust-none" style={{ flexGrow: s.wait }} />}
                    <span className="min-w-1 rounded-sm bg-accent forced-color-adjust-none" style={{ flexGrow: s.active }} />
                    <span style={{ flexGrow: total - (starts[i] ?? 0) - s.wait - s.active }} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption className="mt-4 max-w-prose text-sm text-muted">{stream.description}</figcaption>
    </figure>
  )
}
