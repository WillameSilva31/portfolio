import { useRef, useState } from 'react'
import { projects } from '../../content/projects'
import { uiText } from '../../content/uiText'
import { useIsDesktop } from '../../hooks/useIsDesktop'
import { titleGap } from '../screens/screenStyles'
import { ProjectCard } from './ProjectCard'

const PER_PAGE = 3
const PAGES = Math.ceil(projects.length / PER_PAGE)

/** Seis linhas por card; o `gap-y-3` vira o espaçamento interno do card (12px). */
const rows = 'grid-rows-[auto_auto_auto_auto_auto_1fr] gap-y-3'

function Arrow({ dir, disabled, onClick, buttonRef }: {
  dir: 'prev' | 'next'
  disabled: boolean
  onClick: () => void
  buttonRef: React.Ref<HTMLButtonElement>
}) {
  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === 'prev' ? uiText.previousProjects : uiText.nextProjects}
      className="grid size-[47px] place-items-center rounded-full bg-ink text-cream transition-colors disabled:cursor-not-allowed disabled:border-[1.5px] disabled:border-ink disabled:bg-transparent disabled:text-ink disabled:opacity-40"
    >
      <svg width="8" height="14" viewBox="0 0 8 14" aria-hidden="true" focusable="false">
        <path
          d={dir === 'prev' ? 'M7 1 1 7l6 6' : 'M1 1l6 6-6 6'}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}

type Props = { title: React.ReactNode }

/**
 * Carrossel de projetos (data-model.md › CarouselState; design.md › Carrossel).
 * Computador: 3 cards por vez; celular: lista vertical sem controles.
 */
export function ProjectCarousel({ title }: Props) {
  const isDesktop = useIsDesktop()
  const [page, setPage] = useState(0)
  const prevRef = useRef<HTMLButtonElement>(null)
  const nextRef = useRef<HTMLButtonElement>(null)

  if (!isDesktop) {
    return (
      <div className={`mx-auto flex w-full max-w-[420px] flex-col ${titleGap}`}>
        {title}
        <ul data-testid="project-list" className="flex w-full flex-col gap-6">
          {projects.map((p) => (
            <li key={p.id} className={`grid ${rows}`}>
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>
      </div>
    )
  }

  const go = (to: number) => {
    setPage(to)
    // A seta clicada pode ficar desabilitada: o foco passa para a outra.
    queueMicrotask(() => (to === 0 ? nextRef : prevRef).current?.focus())
  }
  const first = page * PER_PAGE + 1
  const last = Math.min(first + PER_PAGE - 1, projects.length)

  return (
    <div className={`mx-auto flex w-full max-w-[1120px] flex-col ${titleGap}`}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        {title}
        <div className="flex items-center gap-3">
          <p data-testid="carousel-counter" aria-live="polite" className="mr-1 text-[15px] font-bold text-muted">
            {first}–{last} de {projects.length}
          </p>
          <Arrow dir="prev" disabled={page === 0} onClick={() => go(page - 1)} buttonRef={prevRef} />
          <Arrow dir="next" disabled={page === PAGES - 1} onClick={() => go(page + 1)} buttonRef={nextRef} />
        </div>
      </div>
      {/* -mt-2.5 compensa a folga de cima (sombra e hover dos cards): os cards começam a 32px do título (FR-009). */}
      <div className="-mx-3 -mt-2.5 overflow-clip px-3 pt-2.5 pb-10">
        <ul
          data-testid="project-list"
          className={`grid auto-cols-[calc((100%-48px)/3)] grid-flow-col gap-x-6 ${rows} transition-transform duration-[450ms] ease-in-out motion-reduce:transition-none`}
          style={{ transform: `translateX(calc(${-page} * (100% + 24px)))` }}
        >
          {projects.map((p, i) => (
            <li
              key={p.id}
              inert={Math.floor(i / PER_PAGE) !== page}
              className="row-span-6 grid grid-rows-subgrid"
            >
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
