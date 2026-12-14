import { projectsTitle } from '../../content/projects'
import { ProjectCarousel } from '../projects/ProjectCarousel'
import { SectionTitle } from '../ui/SectionTitle'
import { screenBase } from './screenStyles'

/** Tela 04 · Projetos: título à esquerda, contador e setas à direita (design.md › Carrossel). */
export function ProjectsScreen() {
  return (
    <div className={`bg-cream ${screenBase}`}>
      <ProjectCarousel title={<SectionTitle>{projectsTitle}</SectionTitle>} />
    </div>
  )
}
