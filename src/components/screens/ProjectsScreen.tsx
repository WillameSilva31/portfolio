import { projectsTitle } from '../../content/projects'
import { ProjectCarousel } from '../projects/ProjectCarousel'
import { SectionTitle } from '../ui/SectionTitle'
import { SectionFrame } from './SectionFrame'

/** Tela 04 · Projetos: carrossel centralizado abaixo do título (spec 002 FR-070 a FR-072). */
export function ProjectsScreen() {
  return (
    <SectionFrame className="bg-cream" title={<SectionTitle>{projectsTitle}</SectionTitle>}>
      <ProjectCarousel />
    </SectionFrame>
  )
}
