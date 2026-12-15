import { useCallback, useEffect, useState } from 'react'
import { indexFromHash, screens } from '../../content/screens'
import type { ScreenId } from '../../content/types'
import { useActiveSection } from '../../hooks/useActiveSection'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { ScreenContent } from '../screens/ScreenContent'
import { MobileMenu } from './MobileMenu'

const ids = screens.map((s) => s.id)

/**
 * Modo celular: sete seções empilhadas, rolagem só vertical (contracts/navigation.md).
 */
export function MobileLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const reducedMotion = useReducedMotion()
  const active = useActiveSection(ids, screens[indexFromHash(window.location.hash)].id) as ScreenId

  const scrollTo = useCallback(
    (id: ScreenId, smooth: boolean) => {
      document.getElementById(id)?.scrollIntoView({ behavior: smooth && !reducedMotion ? 'smooth' : 'auto', block: 'start' })
    },
    [reducedMotion],
  )

  // Ao abrir (ou ao vir do modo computador) já na seção do endereço.
  useEffect(() => {
    const index = indexFromHash(window.location.hash)
    if (index > 0) scrollTo(screens[index].id, false)
    // Só na montagem.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // O endereço acompanha a seção mais visível (sem criar histórico).
  useEffect(() => {
    if (window.location.hash !== `#${active}` && window.location.hash !== '') {
      window.history.replaceState(null, '', `#${active}`)
    }
  }, [active])

  const navigate = (id: ScreenId) => {
    setMenuOpen(false)
    scrollTo(id, true)
    window.history.replaceState(null, '', `#${id}`)
  }

  return (
    <>
      <MobileMenu open={menuOpen} onToggle={setMenuOpen} currentId={active} onNavigate={navigate} />
      <main>
        {screens.map((s) => (
          <section key={s.id} id={s.id} aria-label={s.label} className="h-[calc(100dvh-var(--navbar-height))] scroll-mt-16 overflow-clip">
            <ScreenContent id={s.id} onNavigate={navigate} />
          </section>
        ))}
      </main>
    </>
  )
}
