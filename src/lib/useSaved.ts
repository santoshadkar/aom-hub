import { useState } from 'react'
import { readStored, writeStored } from './storage'

/** State that is kept in this browser, with one step of undo for clearing and importing. */
export function useSaved<T>(key: string, isValid: (v: unknown) => v is T, empty: T) {
  const [value, setValue] = useState<T>(() => readStored(key, isValid, empty))
  const [previous, setPrevious] = useState<T>()
  const [saved, setSaved] = useState(true)
  const put = (next: T) => {
    setValue(next)
    setSaved(writeStored(key, next))
  }
  return {
    value,
    /** False when the browser refused to store the last change. */
    saved,
    set(next: T) {
      setPrevious(undefined)
      put(next)
    },
    replace(next: T) {
      setPrevious(value)
      put(next)
    },
    undo: previous === undefined ? undefined : () => {
      setPrevious(undefined)
      put(previous)
    },
  }
}
