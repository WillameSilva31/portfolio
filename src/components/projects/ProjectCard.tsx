import type { Project } from '../../content/types'
import { TagList } from '../ui/Tag'

function ProjectMedia({ media }: { media: Project['media'] }) {
  if (media.kind === 'label') {
    return (
      <div className="flex h-[210px] items-center justify-center bg-ink px-6 text-center text-[14px] font-bold text-cream/80">
        {media.text}
      </div>
    )
  }
  return (
    <div className="flex h-[210px] items-center justify-center bg-media">
      <img
        src={media.src}
        srcSet={media.srcSet}
        sizes="(min-width: 1024px) 357px, 420px"
        alt={media.alt}
        width={media.width}
        height={media.height}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-contain"
      />
    </div>
  )
}

/** Card de projeto (design.md › Card de projeto). */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl bg-cream shadow-card">
      <ProjectMedia media={project.media} />
      <div className="flex flex-1 flex-col gap-3 px-6 pt-[22px] pb-6">
        <p className="text-[13px] font-bold text-blood">{project.origin}</p>
        <h3 className="text-[22px] leading-tight font-bold">{project.title}</h3>
        <p className="text-[15px] leading-[1.55] text-muted">{project.description}</p>
        <TagList tags={project.tags} />
      </div>
    </article>
  )
}
