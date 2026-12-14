import { experiences, experienceTitle } from '../../content/experience'
import type { Experience } from '../../content/types'
import { SectionTitle } from '../ui/SectionTitle'
import { TagList } from '../ui/Tag'
import { screenBase, screenInner } from './screenStyles'

function ExperienceItem({ item }: { item: Experience }) {
  return (
    <li className="flex flex-col gap-2.5 border-t border-ink/20 pt-5">
      <p className="text-[14px] leading-[1.4] text-muted">{item.period}</p>
      <h3 className="text-[20px] font-bold">{item.role}</h3>
      <p className="text-[15px] leading-[1.4] font-bold text-blood">{item.company}</p>
      <p className="text-[15px] leading-[1.5] text-muted">{item.description}</p>
      <TagList tags={item.tags} />
    </li>
  )
}

/** Tela 03 · Experiência: grade 3×2 no computador. */
export function ExperienceScreen() {
  return (
    <div className={`bg-cream ${screenBase}`}>
      <div className={`gap-6 ${screenInner}`}>
        <SectionTitle>{experienceTitle}</SectionTitle>
        <ol className="grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          {experiences.map((item) => (
            <ExperienceItem key={item.period + item.role} item={item} />
          ))}
        </ol>
      </div>
    </div>
  )
}
