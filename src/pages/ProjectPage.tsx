import { ReferenceImages } from '../components/EngineeringImage'
import { ThermalAnalysis } from '../components/ThermalAnalysis'
import { ProjectMedia } from '../components/ProjectMedia'
import { useLayoutEffect } from 'react'
import { ProjectFigure } from '../components/ProjectFigure'
import { ProjectLabel } from '../components/ProjectGallery'
import { projects, projectPath, type CaseStudy } from '../content/projects'
import { profile } from '../content/profile'

export function ProjectPage({ project }: { project: CaseStudy }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  useLayoutEffect(() => {
    document.title = project.title + ' — ' + profile.name
  }, [project])

  return (
    <article className="case-study">
      <a className="return" href={import.meta.env.BASE_URL + '#projects'}>← All projects</a>
      <div className="case-intro">
        <div>
          <p className="label">{project.discipline}</p>
          <h1>{project.title}</h1>
          <ProjectLabel project={project} />
          <p>{project.summary}</p>
        </div>
        <ProjectFigure project={project} />
      </div>
      {project.preview?.kind !== 'image' && <ProjectMedia project={project} />}
      <div className="case-body">
        <aside aria-label="Project details">
          {project.role && <p>{project.role}</p>}
          {project.dates && <p>{project.dates}</p>}
          <h2 className="label">Tools and technologies</h2>
          <ul>{project.tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
          {project.preview?.kind === 'image' && <ProjectMedia project={project} />}
          {import.meta.env.DEV && project.slug === 'apex-control' && <ReferenceImages controllerOnly />}
        </aside>
        <div>
          <h2>My contributions</h2>
          <ul className="tasks">
            {project.contributions.map(item => <li key={item}>{item}</li>)}
          </ul>
          {project.sections.map(section =>
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              <p>{section.body}</p>
            </section>
          )}
        </div>
      </div>
      {project.slug === 'thermal-chamber' && <ThermalAnalysis />}
      {project.checks && (
        <table>
          <caption>Thermal verification plan</caption>
          <thead>
            <tr><th scope="col">Parameter</th><th scope="col">Requirement</th><th scope="col">ANSYS simulation</th><th scope="col">Planned physical check</th></tr>
          </thead>
          <tbody>
            {project.checks.map(row =>
              <tr key={row.parameter}>
                <th scope="row">{row.parameter}</th>
                <td data-label="Requirement">{row.target}</td>
                <td data-label="ANSYS simulation">{row.model}</td>
                <td data-label="Planned physical check">{row.planned}</td>
              </tr>
            )}
          </tbody>
        </table>
      )}
      {project.furtherChecks && (
        <section className="planned-checks">
          <h2>Additional checks planned for the prototype</h2>
          <dl>
            {project.furtherChecks.map(check =>
              <div key={check.title}>
                <dt>{check.title}</dt>
                <dd>{check.method}</dd>
              </div>
            )}
          </dl>
        </section>
      )}
      <footer>
        <a href={import.meta.env.BASE_URL + '#projects'}>← All projects</a>
        {next && next !== project && <a href={import.meta.env.BASE_URL + projectPath(next.slug)}>Next project · {next.title} →</a>}
      </footer>
    </article>
  )
}
