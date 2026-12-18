import { useEffect, useRef, useState } from 'react'
import { useMatch } from 'react-router'
import { sections } from '../content/sections'
import { profile } from '../content/profile'
import { ThemePicker } from './ThemePicker'

function useCurrentSection(home: boolean) {
  const [active, setActive] = useState('intro')

  useEffect(() => {
    if (!home) return
    const targets = sections.flatMap(({ id }) => document.getElementById(id) ?? [])
    const header = document.querySelector('header')!
    let observer: IntersectionObserver
    const update = () => {
      const marker = header.offsetHeight + 24
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const requested = targets.find(target => '#' + target.id === location.hash)
      // Several short closing sections can share the last scroll position.
      if (bottom) {
        setActive(requested && requested.getBoundingClientRect().top >= marker - 25
          ? requested.id : 'contact')
        return
      }
      const current = targets.filter(target => target.getBoundingClientRect().top <= marker)
      setActive(current.at(-1)?.id ?? 'intro')
    }
    const observe = () => {
      observer?.disconnect()
      const top = header.offsetHeight + 24
      const below = Math.max(0, window.innerHeight - top - 1)
      observer = new IntersectionObserver(update, { rootMargin: `-${top}px 0px -${below}px` })
      targets.forEach(target => observer.observe(target))
      update()
    }
    observe()
    window.addEventListener('resize', observe)
    window.addEventListener('hashchange', update)
    window.addEventListener('scrollend', update)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', observe)
      window.removeEventListener('hashchange', update)
      window.removeEventListener('scrollend', update)
    }
  }, [home])
  return home ? active : undefined
}

export function SiteHeader() {
  const home = Boolean(useMatch('/'))
  const onExperience = useMatch('/experience/:slug')
  const onProject = useMatch('/projects/:slug')
  const current = useCurrentSection(home)
  const active = onExperience ? 'experience' : onProject ? 'projects' : current
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  const prefix = home ? '' : import.meta.env.BASE_URL

  useEffect(() => {
    if (!open) return
    const dismiss = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false)
    }
    const close = () => setOpen(false)
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    window.addEventListener('resize', close)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      window.removeEventListener('resize', close)
    }
  }, [open])

  return (
    <header ref={header} onKeyDown={event => {
      if (open && event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }}>
      <div className="frame header-row">
        <a className="mark font-display" href={prefix + '#intro'} aria-label={profile.monogram + ' — ' + profile.name + ' home'} onClick={() => setOpen(false)}>{profile.monogram}</a>
        <button ref={toggle} className="menu-toggle" aria-expanded={open} aria-controls="navigation"
          onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
          <svg aria-hidden="true" width="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.5">
            <path d={open ? 'M3 3l14 14M3 17 17 3' : 'M1 6h18M1 14h18'}/>
          </svg>
        </button>
        <nav id="navigation" aria-label="Main" data-open={open}>
          {sections.map(({ id, label }) =>
            <a key={id} href={prefix + '#' + id} aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)}>{label}</a>
          )}
        </nav>
        <ThemePicker />
      </div>
    </header>
  )
}
