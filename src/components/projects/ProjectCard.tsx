import { projectLinkLabels } from '../../content/projects'
import type { Project } from '../../content/types'
import { ExternalLink } from '../ui/ExternalLink'
import { TagList } from '../ui/Tag'

/** Altura flexível da mídia (spec 002 FR-003; research R4): até 210px, encolhe com a altura. */
const mediaHeight = 'h-[clamp(72px,16dvh,210px)]'

function ProjectMedia({ media }: { media: Project['media'] }) {
  if (media.kind === 'label') {
    return (
      <div className={`${mediaHeight} flex items-center justify-center bg-ink px-6 text-center text-[14px] font-bold text-cream/80`}>
        {media.text}
      </div>
    )
  }
  return (
    <div className={`${mediaHeight} flex items-center justify-center bg-media`}>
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

/** Só mostra o destino que existe e é público (Princípio III). */
function ProjectLinks({ links }: { links: Project['links'] }) {
  const items = (Object.keys(projectLinkLabels) as (keyof typeof projectLinkLabels)[]).filter((k) => links[k])
  return (
    <p className="flex items-end gap-4 px-5 lg:px-6">
      {items.map((k) => (
        <ExternalLink
          key={k}
          href={links[k]!}
          className="text-[15px] font-bold text-ink underline-offset-4 hover:underline"
        >
          {projectLinkLabels[k]}
        </ExternalLink>
      ))}
    </p>
  )
}

/**
 * Card de projeto (design.md › Card de projeto).
 * Usa `subgrid` com 6 linhas (mídia, origem, título, descrição, tags, link): o elemento pai
 * define as linhas, então título, descrição, tags e link começam na mesma altura em todos
 * os cards (spec FR-043).
 */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="row-span-6 grid grid-rows-subgrid overflow-hidden rounded-xl bg-cream pb-[clamp(10px,2dvh,24px)] shadow-card">
      <ProjectMedia media={project.media} />
      <p className="mt-1 px-5 text-[12px] font-bold text-blood lg:px-6 lg:text-[13px]">{project.origin}</p>
      <h3 className="px-5 text-[clamp(17px,2.6dvh,22px)] leading-tight font-bold lg:px-6">{project.title}</h3>
      <p className="px-5 text-[clamp(12px,1.8dvh,15px)] leading-[1.5] text-muted lg:px-6">{project.description}</p>
      <div className="px-5 lg:px-6">
        <TagList tags={project.tags} size="sm" />
      </div>
      <ProjectLinks links={project.links} />
    </article>
  )
}
