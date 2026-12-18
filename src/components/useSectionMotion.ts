import { useEffect } from 'react'

// Observe content inside sections so the animated transforms never move anchor targets.
export function useSectionMotion() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || !Element.prototype.animate) return
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const animations = new Set<Animation>()
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)
        if (preference.matches || target.matches(':focus-within')) continue
        const animation = target.animate(
          [{ opacity: 0.65, translate: '0 12px' }, { opacity: 1, translate: '0 0' }],
          { duration: 420, easing: 'cubic-bezier(.2,.65,.3,1)' },
        )
        animations.add(animation)
        animation.onfinish = () => animations.delete(animation)
      }
    })

    const stop = () => {
      observer.disconnect()
      animations.forEach(animation => animation.cancel())
      animations.clear()
    }
    if (!preference.matches) {
      const elements = document.querySelectorAll(
        'main > section:not(#intro) > h2, .about > div, .rotations article, .employer, ' +
        '.gallery article, .degree, .outreach li, .community-photo, #contact > div, .case-body section, ' +
        '.role-body details, .case-study table, .thermal-layout, .engineering-image',
      )
      elements.forEach(element => observer.observe(element))
      preference.addEventListener('change', stop)
    }
    return () => {
      preference.removeEventListener('change', stop)
      stop()
    }
  }, [])
}
