import { useEffect, useRef } from 'react'
import { indexOfScreen, screens } from '../../content/screens'
import type { ScreenId } from '../../content/types'
import { useScreenNavigation } from '../../hooks/useScreenNavigation'
import { ScreenContent } from '../screens/ScreenContent'
import { Navbar } from './Navbar'
import { Pagination } from './Pagination'

/**
 * Modo computador: telas lado a lado num trilho horizontal (contracts/navigation.md).
 * Só a tela visível é interativa; as demais ficam `inert`.
 */
export function DesktopLayout() {
  const { currentIndex, focusRequest, goTo, next, prev } = useScreenNavigation()
  const trackRef = useRef<HTMLDivElement>(null)
  const current = screens[currentIndex]

  // Ao navegar, o foco vai para o título da nova tela (sem rolar o trilho).
  useEffect(() => {
    if (focusRequest === 0) return
    const title = trackRef.current?.querySelector<HTMLElement>(
      `[data-screen="${current.id}"] [data-screen-title]`,
    )
    title?.focus({ preventScroll: true })
  }, [focusRequest, current.id])

  const navigate = (id: ScreenId) => goTo(indexOfScreen(id))

  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <Navbar currentId={current.id} onNavigate={navigate} />
      <main className="relative min-h-0 flex-1 overflow-clip">
        <div
          ref={trackRef}
          className="flex h-full transition-transform duration-500 ease-in-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {screens.map((s, i) => (
            <section
              key={s.id}
              id={s.id}
              data-screen={s.id}
              aria-label={s.label}
              inert={i !== currentIndex}
              className="h-full w-full shrink-0 overflow-y-auto"
            >
              <ScreenContent id={s.id} onNavigate={navigate} />
            </section>
          ))}
        </div>
      </main>
      <Pagination index={currentIndex} onPrev={prev} onNext={next} />
    </div>
  )
}
