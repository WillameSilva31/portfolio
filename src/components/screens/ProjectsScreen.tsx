import { projectsTitle } from '../../content/projects'
import { ProjectCarousel } from '../projects/ProjectCarousel'
import { SectionTitle } from '../ui/SectionTitle'
import { screenTop } from './screenStyles'

/** Tela 04 · Projetos: título à esquerda, contador e setas à direita (design.md › Carrossel). */
export function ProjectsScreen() {
  return (
    <div className={`bg-cream ${screenTop}`}>
      <ProjectCarousel title={<SectionTitle>{projectsTitle}</SectionTitle>} />
    </div>
  )
}
