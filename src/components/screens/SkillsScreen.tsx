import { skills } from '../../content/skills'
import { SectionTitle } from '../ui/SectionTitle'
import { TagList } from '../ui/Tag'
import { contentWidth, screenBase } from './screenStyles'

/** Tela 05 · Habilidades (fundo escuro). */
export function SkillsScreen() {
  return (
    <div className={`on-dark gap-8 bg-ink text-cream ${screenBase}`}>
      <SectionTitle>{skills.title}</SectionTitle>
      <ul className={`grid gap-10 sm:grid-cols-2 lg:grid-cols-3 ${contentWidth}`}>
        {skills.groups.map((group) => (
          <li key={group.name} className="flex flex-col gap-3.5">
            <h3 className="text-[20px] font-bold">{group.name}</h3>
            <TagList tags={group.skills} tone="dark" />
          </li>
        ))}
      </ul>
      <div className="flex max-w-[820px] flex-col gap-3.5 pt-4">
        <h3 className="text-[20px] font-bold">{skills.howIWork.title}</h3>
        <p className="text-[17px] leading-[1.6] text-cream/90">{skills.howIWork.text}</p>
      </div>
    </div>
  )
}
