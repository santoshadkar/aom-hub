import { useEffect, useState } from 'react'
import { readStored, writeStored } from './storage'

export const THEMES = ['system', 'light', 'dark'] as const
export type Theme = (typeof THEMES)[number]

const isTheme = (v: unknown): v is Theme => THEMES.includes(v as Theme)

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => readStored('theme', isTheme, 'system'))

  useEffect(() => {
    const system = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () =>
      document.documentElement.classList.toggle('dark', theme === 'dark' || (theme === 'system' && system.matches))
    apply()
    system.addEventListener('change', apply)
    return () => system.removeEventListener('change', apply)
  }, [theme])

  return {
    theme,
    choose(next: Theme) {
      setTheme(next)
      writeStored('theme', next)
    },
  }
}
