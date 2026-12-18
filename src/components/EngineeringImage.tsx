import { useRef } from 'react'
import type { ImageAsset } from '../types/portfolio'

export function EngineeringImage({ image, caption }: { image: ImageAsset; caption: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <figure className="engineering-image">
      <button type="button" aria-haspopup="dialog" aria-label={'Enlarge ' + image.alt}
        onClick={() => dialog.current?.showModal()}>
        <img {...image} loading="lazy" decoding="async" />
        <span aria-hidden="true">⤢</span>
      </button>
      <figcaption>{caption}</figcaption>
      <dialog ref={dialog} className="photo-viewer" aria-label={image.alt}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
        <div>
          <div className="viewer-bar">
            <a href={image.src} target="_blank" rel="noreferrer">Full resolution ↗</a>
            <button type="button" onClick={() => dialog.current?.close()}>Close ×</button>
          </div>
          <img {...image} loading="lazy" />
        </div>
      </dialog>
    </figure>
  )
}

// These references are available for local review only.
export function ReferenceImages({ controllerOnly = false }: { controllerOnly?: boolean }) {
  const files = import.meta.env.DEV ? Object.keys(import.meta.glob('/local-photos/*.webp')) : []
  const references = [
    {
      name: 'slip-table', width: 988, height: 602,
      alt: 'Numbered equipment illustration showing the slip table attached to a horizontal shaker',
      caption: 'Equipment reference · A slip table provides the mounting surface for horizontal vibration testing.',
    },
    {
      name: 'controller', width: 940, height: 612,
      alt: 'Vibration controller interface with power spectral density plots and channel histories',
      caption: controllerOnly
        ? 'Vibration controller interface · 2016 reference example, predating my internship.'
        : 'Interface reference · This 2016 example illustrates the plots used in vibration testing. The readings predate my internship.',
    },
  ].filter(item => (!controllerOnly || item.name === 'controller') && files.includes('/local-photos/' + item.name + '.webp'))
  if (!references.length) return null
  return (
    <div className="reference-images">
      {references.map(({ name, caption, ...image }) =>
        <EngineeringImage key={name} caption={caption}
          image={{ ...image, src: import.meta.env.BASE_URL + 'local-photos/' + name + '.webp' }} />
      )}
    </div>
  )
}
