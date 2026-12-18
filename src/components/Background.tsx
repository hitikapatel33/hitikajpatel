import { education } from '../content/background'
import { internship, rotations, experiencePath } from '../content/experience'
import { profile } from '../content/profile'
import { Portrait } from './ProfileIntro'

export function About() {
  return (
    <section id="about" tabIndex={-1} className="overview about" aria-labelledby="about-heading">
      <div>
        <h2 id="about-heading">About me</h2>
        <Portrait placement="about" />
        <p className="education-note">{profile.university}<br/>{education.concentration}<br/>Expected {profile.expectedGraduation}</p>
      </div>
      <div>
        <p className="lead">I first got to know power amplifiers by putting them together. The next summer, I tested them.</p>
        <p>At the assembly bench, I thought about how to route a wire so I could still reach the next terminal. In quality engineering, I had a different question. When a test result fell outside the specification, where should we look first?</p>
        <p>I want to work in quality engineering in aerospace or manufacturing, tracing failures to their root causes and improving the processes behind each product. I’m also interested in mechanical design and how engineers verify that products meet regulatory requirements. My long-term goal is to lead an engineering team.</p>
        <a href={import.meta.env.BASE_URL + experiencePath('quality')}>Read about my quality work <span aria-hidden="true">→</span></a>
      </div>
    </section>
  )
}

export function ExperienceOverview() {
  return (
    <section id="experience" tabIndex={-1} aria-labelledby="experience-heading">
      <div className="employer">
        <h2 id="experience-heading">Experience</h2>
        <div>
          <h3>{internship.employer}</h3>
          <p>{internship.role}</p>
          <p className="date font-mono">{internship.location} · {internship.dates}</p>
        </div>
      </div>
      <div className="rotations">
        {rotations.map(rotation =>
          <article key={rotation.slug}>
            <p className="label">{rotation.period}</p>
            <h3>{rotation.discipline}</h3>
            <p>{rotation.summary}</p>
            <a href={import.meta.env.BASE_URL + experiencePath(rotation.slug)}>
              {rotation.title} <span aria-hidden="true">→</span>
            </a>
          </article>
        )}
      </div>
    </section>
  )
}
