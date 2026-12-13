import { useEffect, useState } from 'react'
import { Segmented, SegmentedOption } from './Segmented'

export type ThemeChoice = 'system' | 'light' | 'dark'
const KEY = 'cs-theme' // same key as tokens/theme-init.js

function apply(choice: ThemeChoice) {
  const root = document.documentElement
  if (choice === 'system') delete root.dataset.theme
  else root.dataset.theme = choice
  try {
    if (choice === 'system') localStorage.removeItem(KEY)
    else localStorage.setItem(KEY, choice)
  } catch {}
}

/** Light / dark / follow the system. Pair with tokens/theme-init.js so the choice applies before first paint. */
export function ThemeSwitch({ labels = { system: 'Auto', light: 'Light', dark: 'Dark' } }: { labels?: Record<ThemeChoice, string> }) {
  const [choice, setChoice] = useState<ThemeChoice>('system')
  useEffect(() => {
    const t = document.documentElement.dataset.theme
    if (t === 'light' || t === 'dark') setChoice(t)
  }, [])
  const pick = (c: ThemeChoice) => {
    setChoice(c)
    apply(c)
  }
  return (
    <Segmented label="Theme">
      {(['system', 'light', 'dark'] as const).map((c) => (
        <SegmentedOption key={c} pressed={choice === c} onClick={() => pick(c)}>
          {labels[c]}
        </SegmentedOption>
      ))}
    </Segmented>
  )
}
