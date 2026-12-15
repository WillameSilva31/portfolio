import { experiences, experienceTitle } from '../../content/experience'
import { useIsDesktop } from '../../hooks/useIsDesktop'
import { SectionTitle } from '../ui/SectionTitle'
import { ExperienceCard } from './ExperienceCard'
import { ExperienceCarousel } from './ExperienceCarousel'
import { SectionFrame } from './SectionFrame'
import { contentWidth } from './screenStyles'

/** Tela 03 · Experiência: grade de 3 colunas no computador, carrossel no celular (FR-060, FR-061). */
export function ExperienceScreen() {
  const isDesktop = useIsDesktop()
  return (
    <SectionFrame className="bg-cream" title={<SectionTitle>{experienceTitle}</SectionTitle>}>
      {isDesktop ? (
        <ol className={`grid grid-cols-3 gap-x-6 gap-y-[clamp(8px,2dvh,16px)] ${contentWidth}`}>
          {experiences.map((item) => (
            <li key={item.period + item.role}>
              <ExperienceCard item={item} />
            </li>
          ))}
        </ol>
      ) : (
        <ExperienceCarousel items={experiences} />
      )}
    </SectionFrame>
  )
}
