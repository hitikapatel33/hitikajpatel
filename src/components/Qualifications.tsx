import { CommunityPhotos } from './CommunityPhotos'
import { community, education, expertise } from '../content/background'
import { profile } from '../content/profile'
import '../styles/qualifications.css'

export function Expertise() {
  return (
    <section id="expertise" className="qualifications" tabIndex={-1} aria-labelledby="expertise-heading">
      <h2 id="expertise-heading">Technical expertise</h2>
      <ul className="skills-list">
        {expertise.map(({ field, skills, example, path }) =>
          <li key={field}>
            <h3>{field}</h3>
            <p>{skills}</p>
            <a href={path.startsWith('#') ? path : import.meta.env.BASE_URL + path}>
              {example} <span aria-hidden="true">{path.startsWith('#') ? '↓' : '↗'}</span>
            </a>
          </li>
        )}
      </ul>
    </section>
  )
}

export function Education() {
  return (
    <section id="education" className="qualifications" tabIndex={-1} aria-labelledby="education-heading">
      <h2 id="education-heading">Education</h2>
      <div className="degree">
        <div>
          <p className="font-mono date">{education.campus} · Expected {profile.expectedGraduation}</p>
          <h3>{profile.university}</h3>
          <p>B.S. in {profile.degree}</p>
          <p>Concentration in {education.concentration}</p>
          <p className="font-mono date">GPA {education.gpa}</p>
        </div>
        <div>
          <h4 className="label">Selected coursework</h4>
          <ul>{education.coursework.map(course => <li key={course}>{course}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}

export function Leadership() {
  return (
    <section id="leadership" className="qualifications" tabIndex={-1} aria-labelledby="leadership-heading">
      <h2 id="leadership-heading">Leadership and community</h2>
      <div className="outreach-intro">
        <div>
          <h3>{community.role}</h3>
          <p>{community.organization}</p>
          <p className="date font-mono">{community.location} · {community.dates}</p>
          <p>Fluent in {community.languages.join(' and ')}</p>
        </div>
        <p>{community.summary}</p>
      </div>
      <CommunityPhotos>
        <ol>
          {community.events.map(event =>
            <li key={event.title}>
              <p className="date font-mono">{event.dates}</p>
              <h3>{event.title}</h3>
              <p>{event.description}</p>
            </li>
          )}
        </ol>
      </CommunityPhotos>
    </section>
  )
}

export function Contact() {
  return (
    <>
      <section id="contact" className="qualifications" tabIndex={-1} aria-labelledby="contact-heading">
        <div>
          <h2 id="contact-heading">Get in touch</h2>
          <p>I’d love to hear about opportunities in quality engineering, mechanical design or manufacturing as I prepare to graduate in {profile.expectedGraduation}.</p>
        </div>
        <div className="contact-links">
          <a href={'mailto:' + profile.email}>{profile.email}<span aria-hidden="true">↗</span></a>
          <a href={profile.linkedin}>LinkedIn<span aria-hidden="true">↗</span></a>
          <a href={import.meta.env.BASE_URL + profile.resume} download>Download résumé (PDF)<span aria-hidden="true">↓</span></a>
        </div>
      </section>
      <footer className="home-footer">
        <span>{profile.name}</span>
        <a href="#intro">Back to top ↑</a>
      </footer>
    </>
  )
}
