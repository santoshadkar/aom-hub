import { useState } from 'react'
import { parseSaveFile, toSaveFile, type SaveKind } from '@/lib/saveFile'
import type { OrgId } from '@/schema'

const BUTTON = 'rounded-md border border-control px-4 py-2 text-sm font-medium hover:bg-surface'

type Props<T> = {
  kind: SaveKind
  org: OrgId
  data: T
  hasData: boolean
  isValid: (v: unknown) => v is T
  /** False when the browser could not store the last change. */
  saved: boolean
  onImport: (data: T) => void
  onClear: () => void
  onUndo?: () => void
}

/** Export, import and clear for anything that is kept in the browser. */
export function SaveBar<T>({ kind, org, data, hasData, isValid, saved, onImport, onClear, onUndo }: Props<T>) {
  const [message, setMessage] = useState('')

  const exportFile = () => {
    const url = URL.createObjectURL(new Blob([toSaveFile(kind, org, data)], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `aom-hub-${kind}-${org}.json`
    link.click()
    URL.revokeObjectURL(url)
    setMessage('Exported. Look in your downloads folder.')
  }
  const importFile = async (file: File) => {
    const text = await file.text().catch(() => '')
    const result = parseSaveFile(text, kind, org, isValid)
    if (result.ok) onImport(result.data)
    setMessage(result.ok ? 'Imported. Your earlier entries were replaced.' : result.error)
  }

  return (
    <div className="print:hidden">
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className={`${BUTTON} disabled:opacity-50`} disabled={!hasData} onClick={exportFile}>
          Export as JSON
        </button>
        <label className={`${BUTTON} cursor-pointer has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent`}>
          Import from JSON
          <input
            type="file"
            accept=".json,application/json"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) void importFile(file)
              // Allows the same file to be chosen again.
              e.target.value = ''
            }}
          />
        </label>
        {hasData && (
          <button
            type="button"
            className={BUTTON}
            onClick={() => {
              onClear()
              setMessage('Cleared.')
            }}
          >
            Clear all
          </button>
        )}
        {onUndo && (
          <button
            type="button"
            className={BUTTON}
            onClick={() => {
              onUndo()
              setMessage('Your earlier entries are back.')
            }}
          >
            Undo
          </button>
        )}
      </div>
      <p role="status" className="mt-3 text-sm">
        {saved ? message : 'Your browser did not save the last change. Export a file to keep your work.'}
      </p>
      <p className="mt-1 text-sm text-muted">Entries stay in this browser. Nothing is sent anywhere.</p>
    </div>
  )
}
