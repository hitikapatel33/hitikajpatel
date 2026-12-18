import { Route, Routes } from 'react-router'
import { SiteHeader } from './components/SiteHeader'
import { Home } from './pages/Home'
import { ExperiencePage } from './pages/ExperiencePage'
import { rotations, experiencePath } from './content/experience'
import { projects, projectPath } from './content/projects'
import { ProjectPage } from './pages/ProjectPage'
import './styles/system.css'
import './styles/layout.css'
import './styles/experience.css'
import './styles/projects.css'
import './styles/motion.css'
import { useSectionMotion } from './components/useSectionMotion'

export function App() {
  useSectionMotion()
  return (
    <div className="surface">
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="frame">
        <Routes>
          <Route path="/" element={<Home />} />
          {rotations.map(rotation =>
            <Route key={rotation.slug} path={experiencePath(rotation.slug)}
              element={<ExperiencePage rotation={rotation} />} />
          )}
          {projects.map(project =>
            <Route key={project.slug} path={projectPath(project.slug)}
              element={<ProjectPage project={project} />} />
          )}
          <Route path="*" element={
            <div className="py-20">
              <h1>Page not found</h1>
              <a href={import.meta.env.BASE_URL}>Return to the portfolio</a>
            </div>
          } />
        </Routes>
      </main>
    </div>
  )
}
