import { projects, projectPath, type CaseStudy } from '../content/projects'
import { ProjectDrawing } from './ProjectDrawing'

export function ProjectLabel({ project }: { project: CaseStudy }) {
  return <p className="project-label font-mono">{project.status && project.status + ' · '}{project.focus}</p>
}

export function ProjectGallery() {
  return (
    <section id="projects" tabIndex={-1} aria-labelledby="projects-heading">
      <h2 id="projects-heading">Engineering projects</h2>
      <div className="gallery">
        {projects.map(project =>
          <article key={project.slug}>
            <ProjectDrawing project={project} />
            <ProjectLabel project={project} />
            <h3>
              <a href={import.meta.env.BASE_URL + projectPath(project.slug)}>
                {project.title} <span aria-hidden="true">↗</span>
              </a>
            </h3>
            <p>{project.summary}</p>
            <p className="methods"><strong>{project.discipline}</strong> · {project.tools.join(', ')}</p>
          </article>
        )}
      </div>
    </section>
  )
}
