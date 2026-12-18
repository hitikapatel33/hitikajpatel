import { useRef, useState } from 'react'

const photos = [
  {
    file: 'diwali-podium.webp', width: 1200, height: 800,
    caption: 'BAPS Diwali celebration at the State Capitol',
    alt: 'A speaker in yellow addressing the audience from a wooden lectern at a Diwali celebration',
  },
  {
    file: 'youth-group.webp', width: 1600, height: 739,
    caption: 'Youth summer camp · Robbinsville, NJ · 2024',
    alt: 'Camp participants in matching navy shirts gathered around a group sign',
  },
  {
    file: 'community-group.webp', width: 1200, height: 900,
    caption: 'Youth summer camp · Springfield, MA · 2024',
    alt: 'Four participants standing together beside a heart-shaped display at Satsang Shibir',
  },
] as const

function photoUrl(file: string) {
  return import.meta.env.BASE_URL + 'photos/' + file
}

export function CommunityPhotos({ children }: { children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const current = photos[index] ?? photos[0]

  function move(direction: number) {
    setIndex(previous => (previous + direction + photos.length) % photos.length)
  }

  function thumbnail(photo: typeof photos[number], position: number) {
    return (
      <figure key={photo.file} className="community-photo">
        <button type="button" aria-haspopup="dialog" aria-label={'Enlarge ' + photo.caption}
          onClick={() => {
            setIndex(position)
            dialog.current?.showModal()
          }}>
          <img src={photoUrl(photo.file)} width={photo.width} height={photo.height}
            alt={photo.alt} loading="lazy" decoding="async" />
          <span aria-hidden="true">⤢</span>
        </button>
        <figcaption>{photo.caption}</figcaption>
      </figure>
    )
  }

  return (
    <>
      <div className="outreach">
        {thumbnail(photos[0], 0)}
        {children}
      </div>
      <div className="community-gallery">
        {photos.slice(1).map((photo, i) => thumbnail(photo, i + 1))}
      </div>
      <dialog ref={dialog} className="photo-viewer" aria-label="Community photographs"
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft') move(-1)
          if (event.key === 'ArrowRight') move(1)
        }}>
        <div>
          <div className="viewer-bar">
            <button type="button" onClick={() => dialog.current?.close()}>Close ×</button>
          </div>
          <img src={photoUrl(current.file)} width={current.width} height={current.height}
            alt={current.alt} loading="lazy" />
          <div className="viewer-bar">
            <button type="button" aria-label="Previous photo" onClick={() => move(-1)}>←</button>
            <p aria-live="polite">{index + 1} / {photos.length} · {current.caption}</p>
            <button type="button" aria-label="Next photo" onClick={() => move(1)}>→</button>
          </div>
        </div>
      </dialog>
    </>
  )
}
