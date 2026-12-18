import { useLayoutEffect, useRef, useState } from 'react'

const options = ['system', 'light', 'dark'] as const
type Theme = typeof options[number]

export function ThemePicker() {
  const [preference, setPreference] = useState<Theme>(() =>
    typeof document === 'undefined' ? 'system' :
      options.find(value => value === document.documentElement.dataset.preference) ?? 'system'
  )

  const picker = useRef<HTMLSelectElement>(null)
  useLayoutEffect(() => {
    // Hydration preserves the static select value until a user edit.
    if (picker.current) picker.current.value = preference
    const system = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const root = document.documentElement
      root.dataset.preference = preference
      root.dataset.theme = preference === 'system'
        ? (system.matches ? 'dark' : 'light')
        : preference
    }
    apply()
    system.addEventListener('change', apply)
    return () => system.removeEventListener('change', apply)
  }, [preference])

  function select(value: Theme) {
    setPreference(value)
    try {
      localStorage.setItem('hp-theme', value)
    } catch {
      // Storage can be disabled. Keep the choice for this visit.
    }
  }

  return (
    <label className="theme-picker" title="Color theme">
      <svg aria-hidden="true" width="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <g className="sun"><circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></g>
        <path className="moon" d="M21 13A9 9 0 1 1 11 3a8 8 0 0 0 10 10Z"/>
      </svg>
      <svg aria-hidden="true" width="11" viewBox="0 0 12 8"><path fill="none" stroke="currentColor" strokeWidth="1.5" d="m1 1 5 5 5-5"/></svg>
      <select ref={picker} aria-label="Color theme" value={preference} onChange={event => select(event.target.value as Theme)}>
        {options.map(value => <option key={value} value={value}>{value[0]?.toUpperCase()}{value.slice(1)}</option>)}
      </select>
    </label>
  )
}
