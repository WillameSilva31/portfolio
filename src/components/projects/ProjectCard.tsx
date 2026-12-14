import type { Project } from '../../content/types'
import { projectLinkLabels } from '../../content/projects'
import { ExternalLink } from '../ui/ExternalLink'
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

/** Só mostra o destino que existe e é público (Princípio III). */
function ProjectLinks({ links }: { links: Project['links'] }) {
  const items = (Object.keys(projectLinkLabels) as (keyof typeof projectLinkLabels)[]).filter((k) => links[k])
  if (items.length === 0) return null
  return (
    <p className="mt-auto flex gap-4 pt-1">
      {items.map((k) => (
        <ExternalLink key={k} href={links[k]!} className="text-[15px] font-bold text-ink underline-offset-4 hover:underline">
          {projectLinkLabels[k]}
        </ExternalLink>
      ))}
    </p>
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
        <ProjectLinks links={project.links} />
      </div>
    </article>
  )
}
