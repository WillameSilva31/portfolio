import type { Experience } from '../../content/types'
import { TagList } from '../ui/Tag'

/** Card de experiência, usado na grade (computador) e no carrossel (celular). */
export function ExperienceCard({ item }: { item: Experience }) {
  return (
    <article className="flex h-full flex-col gap-[clamp(4px,1dvh,10px)] border-t border-ink/20 pt-[clamp(8px,1.8dvh,20px)]">
      <p className="text-[clamp(12px,1.7dvh,14px)] leading-[1.4] text-muted">{item.period}</p>
      <h3 className="text-[clamp(16px,2.4dvh,20px)] leading-tight font-bold">{item.role}</h3>
      <p className="text-[clamp(13px,1.8dvh,15px)] leading-[1.4] font-bold text-blood">{item.company}</p>
      <p className="text-[clamp(12px,1.75dvh,15px)] leading-[1.45] text-muted">{item.description}</p>
      <TagList tags={item.tags} size="sm" />
    </article>
  )
}
