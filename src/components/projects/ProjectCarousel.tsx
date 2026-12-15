import { useRef, useState } from 'react'
import { projects } from '../../content/projects'
import { uiText } from '../../content/uiText'
import { useIsDesktop } from '../../hooks/useIsDesktop'
import { contentWidth } from '../screens/screenStyles'
import { ProjectCard } from './ProjectCard'

/** Seis linhas por card; o `gap-y` vira o espaçamento interno do card. */
const rows = 'grid-rows-[auto_auto_auto_auto_auto_1fr] gap-y-[clamp(6px,1.1dvh,12px)]'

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
      className="grid size-10 place-items-center rounded-full bg-ink text-cream transition-colors disabled:cursor-not-allowed disabled:border-[1.5px] disabled:border-ink disabled:bg-transparent disabled:text-ink disabled:opacity-40 lg:size-[clamp(40px,6dvh,47px)]"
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

/** Texto do contador (data-model.md › ProjectCarouselState.counter). */
function counterText(page: number, perPage: number): string {
  const first = page * perPage + 1
  const last = Math.min(first + perPage - 1, projects.length)
  return perPage === 1 ? `${first} de ${projects.length}` : `${first}–${last} de ${projects.length}`
}

/**
 * Carrossel de projetos (spec 002 FR-070 a FR-072). `perPage` segue
 * data-model.md › ProjectCarouselState.perPage: 3 no computador, 1 no celular;
 * `page` (ProjectCarouselState.page) vai de 0 a ⌈6/perPage⌉−1.
 */
function Carousel({ perPage }: { perPage: number }) {
  const [page, setPage] = useState(0)
  const prevRef = useRef<HTMLButtonElement>(null)
  const nextRef = useRef<HTMLButtonElement>(null)
  const pages = Math.ceil(projects.length / perPage)

  const go = (to: number) => {
    setPage(to)
    // A seta clicada pode ficar desabilitada: o foco passa para a outra.
    queueMicrotask(() => (to === 0 ? nextRef : to === pages - 1 ? prevRef : null)?.current?.focus())
  }

  return (
    <div className={`flex min-h-0 flex-col gap-2 ${perPage === 1 ? 'max-w-[420px]' : ''} ${contentWidth}`}>
      <div className="flex items-center justify-end gap-3">
        <p data-testid="carousel-counter" aria-live="polite" className="mr-1 text-[15px] font-bold text-muted">
          {counterText(page, perPage)}
        </p>
        <Arrow dir="prev" disabled={page === 0} onClick={() => go(page - 1)} buttonRef={prevRef} />
        <Arrow dir="next" disabled={page === pages - 1} onClick={() => go(page + 1)} buttonRef={nextRef} />
      </div>
      {/* Sem caixa de corte (a sombra não é cortada): os cards das outras páginas ficam transparentes. */}
      <div className="min-h-0 pt-1 pb-3">
        <ul
          data-testid="project-list"
          className={`grid grid-flow-col gap-x-6 ${perPage === 1 ? 'auto-cols-[100%]' : 'auto-cols-[calc((100%-48px)/3)]'} ${rows} transition-transform duration-[450ms] ease-in-out motion-reduce:transition-none`}
          style={{ transform: `translateX(calc(${-page} * (100% + 24px)))` }}
        >
          {projects.map((p, i) => (
            <li key={p.id} inert={Math.floor(i / perPage) !== page} className="row-span-6 grid grid-rows-subgrid transition-opacity duration-[450ms] inert:opacity-0 motion-reduce:transition-none">
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/** Trocar de faixa recomeça na primeira página (data-model.md › ProjectCarouselState.page). */
export function ProjectCarousel() {
  const isDesktop = useIsDesktop()
  return <Carousel key={isDesktop ? 'desktop' : 'mobile'} perPage={isDesktop ? 3 : 1} />
}
