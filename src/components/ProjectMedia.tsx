import { EngineeringImage } from './EngineeringImage'
import { useState } from 'react'
import type { CaseStudy } from '../content/projects'

export function ProjectMedia({ project }: { project: CaseStudy }) {
  const [failed, setFailed] = useState(false)
  const media = project.preview
  if (!media || failed) return null

  const asset = media.kind === 'video' ? media.poster : media.kind === 'model' ? media.fallback : media.image
  const image = media.kind === 'image' ? { ...asset, src: import.meta.env.BASE_URL + asset.src } : asset
  if (media.kind === 'image') return <EngineeringImage image={image} caption={media.caption} />
  const still = (
    <img className="project-still" src={image.src} alt={image.alt}
      width={image.width} height={image.height} loading="lazy" decoding="async"
      onError={() => setFailed(true)} />
  )
  return (
    <figure className="project-media">
      {media.kind === 'video' ? (
        <video controls playsInline preload="none" poster={image.src} src={media.src}
          width={image.width} height={image.height} aria-label={media.caption}
          onError={() => setFailed(true)}>
          {media.captions && <track kind="captions" srcLang="en" label="English" src={media.captions} default />}
        </video>
      ) : still}
      <figcaption>{media.caption}</figcaption>
      {media.kind === 'video' && (
        <details>
          <summary>Video transcript</summary>
          <p>{media.transcript}</p>
        </details>
      )}
    </figure>
  )
}
