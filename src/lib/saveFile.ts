import type { OrgId } from '@/schema'

const NAMES = { assessment: 'an assessment', roadmap: 'a roadmap', builder: 'an operating model' }
export type SaveKind = keyof typeof NAMES

const VERSION = 1

export const toSaveFile = (kind: SaveKind, org: OrgId, data: unknown) =>
  JSON.stringify({ app: 'aom-hub', version: VERSION, kind, org, savedAt: new Date().toISOString(), data }, null, 2)

export type Parsed<T> = { ok: true; data: T } | { ok: false; error: string }

/** Checks everything about a file that came from outside before any of it is used. */
export function parseSaveFile<T>(text: string, kind: SaveKind, org: OrgId, isValid: (v: unknown) => v is T): Parsed<T> {
  const fail = (error: string) => ({ ok: false as const, error })
  let file: Record<string, unknown>
  try {
    file = JSON.parse(text)
  } catch {
    return fail('This file could not be read. Choose a JSON file that was exported from AOM Hub.')
  }
  if (typeof file !== 'object' || file === null || file.app !== 'aom-hub') return fail('This file was not exported from AOM Hub.')
  if (file.version !== VERSION) return fail('This file comes from a different version of AOM Hub.')
  if (file.kind !== kind) return fail(`This file does not contain ${NAMES[kind]}.`)
  if (file.org !== org) return fail('This file belongs to another organisation type. Open that tab to import it.')
  return isValid(file.data) ? { ok: true, data: file.data } : fail('The content of this file is damaged, so nothing was changed.')
}
