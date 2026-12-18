import { ProjectGallery } from '../components/ProjectGallery'
import { useLayoutEffect } from 'react'
import { disciplines } from '../content/profile'
import { Expertise, Education, Leadership, Contact } from '../components/Qualifications'
import { About, ExperienceOverview } from '../components/Background'
import { ProfileIntro } from '../components/ProfileIntro'

const icons = [
  'M32 17a15 15 0 1 1-30 0 15 15 0 1 1 30 0ZM10 17l5 5 9-10M28 28l10 10',
  'M20 1 38 11 20 21 2 11Z M2 11v18l18 10 18-10V11M20 21v18M11 6l18 10v9',
  'M2 37V15l12 7v-7l12 7V4h8l3 33H2ZM8 29h4m5 0h4m5 0h4',
]

export function Home() {
  useLayoutEffect(() => {
    // Native history can restore the menu's scroll position instead of its destination.
    const restore = (behavior: ScrollBehavior) => {
      const target = document.getElementById(location.hash.slice(1))
      target?.focus({ preventScroll: true })
      target?.scrollIntoView({ behavior })
    }
    restore('instant')
    // Font swaps can change the height of earlier sections on narrow screens.
    const initial = document.getElementById(location.hash.slice(1))
    if (initial) {
      const pending = new AbortController()
      const cancel = () => pending.abort()
      for (const event of ['wheel', 'touchstart', 'keydown', 'pointerdown']) {
        window.addEventListener(event, cancel, { signal: pending.signal, passive: true })
      }
      void document.fonts.ready.then(() => {
        if (!pending.signal.aborted && initial === document.activeElement) {
          initial.scrollIntoView({ behavior: 'instant' })
        }
        cancel()
      })
    }
    const navigate = () => restore('auto')
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])

  return (
    <>
      <section id="intro" tabIndex={-1} aria-label="Introduction">
        <ProfileIntro />
        <ul aria-label="Engineering interests" className="disciplines grid md:grid-cols-3">
          {disciplines.map(({title, detail}, i) =>
            <li key={title} className="flex items-center gap-4">
              <svg aria-hidden="true" width="36" viewBox="0 0 40 40" stroke="currentColor" fill="none" strokeWidth="1.6" strokeLinejoin="round"><path d={icons[i]}/></svg>
              <div><h2>{title}</h2><p>{detail}</p></div>
            </li>)}
        </ul>
      </section>
      <About />
      <ExperienceOverview />
      <ProjectGallery />
      <Expertise />
      <Education />
      <Leadership />
      <Contact />
    </>
  )
}
