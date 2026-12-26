/** Editorial checks that a schema cannot express. Pure functions, used by tests/content. */

/** Every string in a value, with the path that leads to it. */
export function collectText(value: unknown, path = ''): { path: string; text: string }[] {
  if (typeof value === 'string') return [{ path, text: value }]
  if (Array.isArray(value)) return value.flatMap((v, i) => collectText(v, `${path}[${i}]`))
  if (value && typeof value === 'object')
    return Object.entries(value).flatMap(([k, v]) => collectText(v, path ? `${path}.${k}` : k))
  return []
}

const RULES: { name: string; pattern: RegExp }[] = [
  { name: 'placeholder text', pattern: /\b(lorem ipsum|TODO|TBD|TBC|FIXME|coming soon|placeholder)\b/i },
  { name: 'retired SAFe name', pattern: /\bSAFe\s*(®|\(R\))?\s*[4-6](\.\d)?\b/i },
  { name: 'percentage (needs a source, or remove it)', pattern: /\d\s?(%|per ?cent\b)/i },
  { name: 'unsourced research claim', pattern: /\b(studies show|research shows|on average|industry benchmark|statistics show)\b/i },
  { name: 'long dash (house style)', pattern: /[\u2013\u2014]/ },
]

export function findRuleBreaks(value: unknown): string[] {
  return collectText(value).flatMap(({ path, text }) =>
    RULES.filter((r) => r.pattern.test(text)).map((r) => `${path}: ${r.name}: "${text.slice(0, 80)}"`),
  )
}

const words = (s: string) => s.toLowerCase().match(/[a-z0-9]+/g) ?? []

function shingles(value: unknown, size = 3): Set<string> {
  const out = new Set<string>()
  for (const { text } of collectText(value)) {
    const w = words(text)
    for (let i = 0; i + size <= w.length; i++) out.add(w.slice(i, i + size).join(' '))
  }
  return out
}

/** Share of three-word phrases two pieces of content have in common: 0 none, 1 identical. */
export function similarity(a: unknown, b: unknown): number {
  const x = shingles(a)
  const y = shingles(b)
  if (!x.size || !y.size) return 0
  let shared = 0
  for (const s of x) if (y.has(s)) shared++
  return shared / (x.size + y.size - shared)
}

/** Whole strings of eight words or more that appear in both. */
export function sharedSentences(a: unknown, b: unknown): string[] {
  const norm = (v: unknown) =>
    collectText(v)
      .map((t) => words(t.text))
      .filter((w) => w.length >= 8)
      .map((w) => w.join(' '))
  const y = new Set(norm(b))
  return norm(a).filter((s) => y.has(s))
}

/** WCAG contrast ratio between two #rrggbb colours. */
export function contrast(a: string, b: string): number {
  const lum = (hex: string) => {
    const [r, g, bl] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
    }) as [number, number, number]
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl
  }
  const [hi, lo] = [lum(a), lum(b)].sort((p, q) => q - p) as [number, number]
  return (hi + 0.05) / (lo + 0.05)
}
