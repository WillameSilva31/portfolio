import { skills } from '../../content/skills'
import { SectionTitle } from '../ui/SectionTitle'
import { TagList } from '../ui/Tag'
import { SectionFrame } from './SectionFrame'
import { contentWidth } from './screenStyles'

/**
 * Tela 05 · Habilidades (fundo escuro): 3 colunas no computador; 2 colunas com tags menores e
 * "Como trabalho" centralizado no celular (spec 002 FR-075, FR-076).
 */
export function SkillsScreen() {
  return (
    <SectionFrame className="on-dark bg-ink text-cream" title={<SectionTitle>{skills.title}</SectionTitle>}>
      <div className={`flex min-h-0 flex-col gap-[clamp(12px,3dvh,32px)] short:gap-2 ${contentWidth}`}>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-[clamp(10px,2dvh,16px)] short:gap-y-1.5 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-[clamp(12px,3dvh,40px)]">
          {skills.groups.map((group) => (
            <li key={group.name} className="flex flex-col gap-2 short:gap-1 lg:gap-3.5">
              <h3 className="text-[14px] leading-tight font-bold lg:text-[clamp(16px,2.4dvh,20px)]">{group.name}</h3>
              <TagList tags={group.skills} tone="dark" size="sm" />
            </li>
          ))}
        </ul>
        <div className="mx-auto flex max-w-[820px] flex-col gap-2 short:gap-1 text-center lg:mx-0 lg:gap-3.5 lg:text-left">
          <h3 className="text-[15px] font-bold lg:text-[clamp(16px,2.4dvh,20px)]">{skills.howIWork.title}</h3>
          <p className="text-[clamp(12px,1.75dvh,14px)] leading-[1.5] short:leading-[1.35] text-cream/90 lg:text-[clamp(14px,2.1dvh,17px)] lg:leading-[1.6]">
            {skills.howIWork.text}
          </p>
        </div>
      </div>
    </SectionFrame>
  )
}
