import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { indexFromHash, screens } from '../content/screens'

/**
 * Navegação do modo computador (contracts/navigation.md; data-model.md › NavigationState).
 * - `currentIndex`: 0–6, sincronizado com o hash (`#projetos`).
 * - `direction`: -1 ou 1, sentido do último deslizamento.
 * - `focusRequest`: incrementa quando a troca veio do menu, da paginação ou do teclado,
 *   para o layout mover o foco ao título da nova tela.
 */
export interface ScreenNavigation {
  currentIndex: number
  direction: -1 | 1
  focusRequest: number
  goTo: (index: number) => void
  next: () => void
  prev: () => void
}

const LAST = screens.length - 1

function isEditable(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  const tag = target.tagName
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable
}

function initialIndex(): number {
  const { hash } = window.location
  const index = indexFromHash(hash)
  // Hash desconhecido → Home, com o endereço corrigido para #home.
  if (hash && hash !== '#' && index === 0 && hash !== '#home') {
    window.history.replaceState(null, '', '#home')
  }
  return index
}

export function useScreenNavigation(startIndex?: number): ScreenNavigation {
  const [currentIndex, setCurrentIndex] = useState(() => startIndex ?? initialIndex())
  const [direction, setDirection] = useState<-1 | 1>(1)
  const [focusRequest, setFocusRequest] = useState(0)
  const indexRef = useRef(currentIndex)
  useLayoutEffect(() => {
    indexRef.current = currentIndex
  }, [currentIndex])

  const goTo = useCallback((index: number) => {
    if (index < 0 || index > LAST || index === indexRef.current) return
    setDirection(index > indexRef.current ? 1 : -1)
    indexRef.current = index
    setCurrentIndex(index)
    setFocusRequest((n) => n + 1)
    window.history.pushState(null, '', `#${screens[index].id}`)
  }, [])

  const next = useCallback(() => goTo(indexRef.current + 1), [goTo])
  const prev = useCallback(() => goTo(indexRef.current - 1), [goTo])

  // "Voltar"/"Avançar" do navegador e mudanças manuais do hash.
  useEffect(() => {
    const sync = () => {
      const index = indexFromHash(window.location.hash)
      if (index === indexRef.current) return
      setDirection(index > indexRef.current ? 1 : -1)
      indexRef.current = index
      setCurrentIndex(index)
    }
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [])

  // Setas do teclado (ignoradas com modificadores ou em campos de texto).
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      if (isEditable(event.target) || isEditable(document.activeElement)) return
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        next()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        prev()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev])

  return { currentIndex, direction, focusRequest, goTo, next, prev }
}
