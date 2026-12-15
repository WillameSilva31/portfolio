import { useEffect, useRef, useState } from 'react'
import { experienceTitle } from '../../content/experience'
import type { Experience } from '../../content/types'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { ExperienceCard } from './ExperienceCard'

/**
 * Carrossel de Experiência no celular (spec 002 FR-061 a FR-063; research R3).
 * Trilho com `scroll-snap` nativo, um card por vez. O card ativo
 * (data-model.md › ExperienceCarouselState.activeIndex) é o que fica ≥ 60% visível; há um
 * pontinho por experiência (ExperienceCarouselState.total). Os rótulos vêm do conteúdo
 * (cargo e empresa), sem texto novo (Princípio II).
 */
export function ExperienceCarousel({ items }: { items: Experience[] }) {
  const trackRef = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index))
        }
      },
      { root: track, threshold: 0.6 },
    )
    track.querySelectorAll('[data-index]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const goTo = (index: number) => {
    setActive(index)
    const track = trackRef.current
    track?.scrollTo?.({ left: index * track.clientWidth, behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  return (
    <div className="flex min-h-0 w-full max-w-[420px] flex-col gap-3">
      <ol
        ref={trackRef}
        data-testid="experience-track"
        aria-label={experienceTitle}
        className="flex min-h-0 snap-x snap-mandatory overflow-x-auto overflow-y-clip [scrollbar-width:none] motion-safe:scroll-smooth"
      >
        {items.map((item, i) => (
          <li key={item.period + item.role} data-index={i} className="w-full shrink-0 snap-start px-0.5">
            <ExperienceCard item={item} />
          </li>
        ))}
      </ol>
      {/* Pelo teclado, os pontinhos (botões) trocam o card. */}
      <fieldset className="m-0 flex justify-center border-0 p-0">
        <legend className="sr-only">{experienceTitle}</legend>
        {items.map((item, i) => (
          <button
            key={item.period + item.role}
            type="button"
            aria-label={`${item.role}, ${item.company}`}
            aria-current={i === active ? 'true' : undefined}
            onClick={() => goTo(i)}
            className="grid size-6 place-items-center rounded-full"
          >
            <span aria-hidden="true" className={`size-2 rounded-full ${i === active ? 'bg-blood' : 'bg-[#cccccc]'}`} />
          </button>
        ))}
      </fieldset>
    </div>
  )
}
