import { useSyncExternalStore } from 'react'

export type Theme = 'light' | 'dark'

const KEY = 'prepa-ci:theme'

function read(): Theme {
  try {
    const stored = typeof localStorage !== 'undefined' ? localStorage.getItem(KEY) : null
    return stored === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

let theme: Theme = read()
const listeners = new Set<() => void>()

function apply(next: Theme) {
  if (typeof document === 'undefined') return
  document.documentElement.classList.toggle('dark', next === 'dark')
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
  if (meta) meta.content = next === 'dark' ? '#0d1413' : '#f4f6f7'
}

apply(theme)

export function setTheme(next: Theme) {
  theme = next
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(KEY, next)
  } catch {
    /* stockage indisponible : le thème reste actif pour cette session */
  }
  apply(next)
  for (const listener of listeners) listener()
}

export function useTheme(): { theme: Theme; setTheme: (next: Theme) => void; toggle: () => void } {
  const current = useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
    () => theme,
    () => 'light' as const,
  )
  return { theme: current, setTheme, toggle: () => setTheme(current === 'dark' ? 'light' : 'dark') }
}
