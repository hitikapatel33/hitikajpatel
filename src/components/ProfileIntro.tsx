import { useEffect } from 'react'
import { useAnimate } from 'motion/react-mini'
import { profile } from '../content/profile'
import { MaterialStudy } from './MaterialStudy'
import '../styles/intro.css'

export function Portrait({ placement }: { placement: 'intro' | 'about' }) {
  const image = profile.portrait
  if (!image || (image.placement !== 'both' && image.placement !== placement)) return null
  return (
    <img className="portrait" src={import.meta.env.BASE_URL + image.src} decoding="async" alt={image.alt}
      width={image.width} height={image.height} style={{ objectPosition: image.focalPoint }}
      loading={placement === 'intro' ? 'eager' : 'lazy'} />
  )
}

export function ProfileIntro() {
  // Keep the prerendered first paint readable, including before hydration.
  const [scope, animate] = useAnimate()
  useEffect(() => {
    if (location.hash || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const controls = ['h1', '.tagline', '.intro', '.study'].map((selector, index) =>
      animate(selector, { opacity: [0.68, 1], transform: ['translateY(10px)', 'translateY(0)'] },
        { duration: 0.42, delay: index * 0.04, ease: 'easeOut' })
    )
    return () => controls.forEach(control => control.cancel())
  }, [animate])

  return (
    <div className="specimen" ref={scope}>
      <div>
        <div className="byline">
          <Portrait placement="intro" />
          <p className="label flex items-center gap-4"><span className="w-10 border-t"/>{profile.degree}</p>
        </div>
        <h1>{profile.name}</h1>
        <p className="tagline font-display italic">{profile.tagline}</p>
        <p className="intro">{profile.introduction}</p>
        <p className="date font-mono">{profile.university} · B.S. expected {profile.expectedGraduation}</p>
        <div className="intro-actions">
          <a href="#experience">
            Explore my work
            <svg width="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M10 2v15m-6-6 6 6 6-6"/>
            </svg>
          </a>
          <a href={import.meta.env.BASE_URL + profile.resume} download>
            Résumé<span className="sr-only"> (download PDF)</span>
            <svg width="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M10 1v12m-5-5 5 5 5-5M2 13v5h16v-5"/>
            </svg>
          </a>
        </div>
      </div>
      <MaterialStudy />
    </div>
  )
}
