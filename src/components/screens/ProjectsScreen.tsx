import { projects, projectsTitle } from '../../content/projects'
import { ProjectCard } from '../projects/ProjectCard'
import { SectionTitle } from '../ui/SectionTitle'
import { contentWidth, screenBase } from './screenStyles'

/** Tela 04 · Projetos (grade provisória; o carrossel entra na US3). */
export function ProjectsScreen() {
  return (
    <div className={`gap-7 bg-cream ${screenBase}`}>
      <SectionTitle>{projectsTitle}</SectionTitle>
      <ul className={`grid gap-6 lg:grid-cols-3 ${contentWidth}`}>
        {projects.map((p) => (
          <li key={p.id} className="flex">
            <ProjectCard project={p} />
          </li>
        ))}
      </ul>
    </div>
  )
}
