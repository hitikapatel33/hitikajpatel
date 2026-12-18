import { ReferenceImages } from '../components/EngineeringImage'
import { useLayoutEffect } from 'react'
import { profile } from '../content/profile'
import { experiencePath, rotations } from '../content/experience'

// Only show local review copies. The glob also works on a fresh clone without photos.
function AssemblyPreview() {
  const files = import.meta.env.DEV ? Object.keys(import.meta.glob('/local-photos/*.webp')) : []
  const photos = [
    { name: 'wiring', height: 1047, alt: 'Wiring harnesses and ring terminals connecting two rows of blue capacitors', caption: 'Capacitor wiring and terminal connections' },
    { name: 'resistors', height: 780, alt: 'Two rows of cylindrical power resistors mounted on a metal baseplate', caption: 'Resistor and capacitor assembly' },
  ].filter(photo => files.includes('/local-photos/' + photo.name + '.webp'))
  if (!photos.length) return null
  return (
    <div className="assembly-photos">
      {photos.map(photo =>
        <figure key={photo.name}>
          <img src={import.meta.env.BASE_URL + 'local-photos/' + photo.name + '.webp'}
            width="1100" height={photo.height} alt={photo.alt} loading="lazy" decoding="async" />
          <figcaption>{photo.caption}</figcaption>
        </figure>
      )}
    </div>
  )
}

export function ExperiencePage({ rotation }: { rotation: typeof rotations[number] }) {
  useLayoutEffect(() => {
    document.title = rotation.title + ' — ' + profile.name
  }, [rotation])

  return (
    <article className="experience-page">
      <a className="return" href={import.meta.env.BASE_URL + '#experience'}>← Back to experience</a>
      <div className="role-intro">
        <p className="label">{rotation.discipline} · {rotation.period}</p>
        <h1>{rotation.title}</h1>
        <p className="lead">{rotation.summary}</p>
        {import.meta.env.DEV && rotation.slug === 'manufacturing' && <AssemblyPreview />}
      </div>
      <div className="role-body">
        <aside aria-label="Internship details">
          <h2>{rotation.employer}</h2>
          <p>{rotation.role}</p>
          <p>{rotation.location}</p>
          <p className="date font-mono">{rotation.dates}</p>
          <h3 className="label">Tools and methods</h3>
          <ul>{rotation.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
        </aside>
        <div>
          <h2>My responsibilities</h2>
          <ul className="tasks">
            {rotation.contributions.map(task => <li key={task}>{task}</li>)}
          </ul>
          <h2>Inside the work</h2>
          {rotation.sections.map(section =>
            <details key={section.heading}>
              <summary>{section.heading}</summary>
              <p>{section.body}</p>
            </details>
          )}
        </div>
      </div>
      {import.meta.env.DEV && rotation.slug === 'quality' && <ReferenceImages />}
      <footer>
        {rotations.filter(other => other.slug !== rotation.slug).map(other =>
          <a key={other.slug} href={import.meta.env.BASE_URL + experiencePath(other.slug)}>
            {other.discipline} <span aria-hidden="true">→</span>
          </a>
        )}
        <a href={import.meta.env.BASE_URL + '#projects'}>Engineering projects →</a>
      </footer>
    </article>
  )
}
