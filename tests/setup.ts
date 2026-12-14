import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, beforeEach, vi } from 'vitest'

/**
 * Ambiente controlável para os testes:
 * - largura da janela (modo computador ≥ 1024px, celular < 1024px)
 * - preferência por movimento reduzido
 * - IntersectionObserver e scrollIntoView (não existem no jsdom)
 */

type Listener = (event: MediaQueryListEvent) => void

const state = { width: 1440, reducedMotion: false }
const queries = new Set<{ query: string; listeners: Set<Listener>; mql: MediaQueryList }>()

function evaluate(query: string): boolean {
  if (query.includes('prefers-reduced-motion')) return state.reducedMotion
  const min = /min-width:\s*(\d+)px/.exec(query)
  const max = /max-width:\s*(\d+)px/.exec(query)
  if (min && state.width < Number(min[1])) return false
  if (max && state.width > Number(max[1])) return false
  return Boolean(min || max)
}

function notifyAll() {
  for (const entry of queries) {
    const matches = evaluate(entry.query)
    Object.defineProperty(entry.mql, 'matches', { value: matches, configurable: true })
    for (const listener of entry.listeners) listener({ matches, media: entry.query } as MediaQueryListEvent)
  }
}

/** Define a largura simulada da janela e avisa os ouvintes de matchMedia. */
export function setViewportWidth(px: number) {
  state.width = px
  Object.defineProperty(window, 'innerWidth', { value: px, configurable: true, writable: true })
  notifyAll()
}

/** Liga/desliga a preferência "reduzir movimento" simulada. */
export function setReducedMotion(value: boolean) {
  state.reducedMotion = value
  notifyAll()
}

window.matchMedia = (query: string): MediaQueryList => {
  const listeners = new Set<Listener>()
  const mql = {
    media: query,
    matches: evaluate(query),
    onchange: null,
    addEventListener: (_: string, l: Listener) => listeners.add(l),
    removeEventListener: (_: string, l: Listener) => listeners.delete(l),
    addListener: (l: Listener) => listeners.add(l),
    removeListener: (l: Listener) => listeners.delete(l),
    dispatchEvent: () => true,
  } as unknown as MediaQueryList
  queries.add({ query, listeners, mql })
  return mql
}

class MockIntersectionObserver implements IntersectionObserver {
  readonly root = null
  readonly rootMargin = ''
  readonly thresholds = [0]
  readonly scrollMargin = ''
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords(): IntersectionObserverEntry[] {
    return []
  }
}
window.IntersectionObserver = MockIntersectionObserver as unknown as typeof IntersectionObserver
Element.prototype.scrollIntoView = vi.fn()

beforeEach(() => {
  state.width = 1440
  state.reducedMotion = false
  Object.defineProperty(window, 'innerWidth', { value: 1440, configurable: true, writable: true })
  localStorage.clear()
  window.history.replaceState(null, '', '/')
})

afterEach(() => {
  cleanup()
  queries.clear()
  vi.clearAllMocks()
})
