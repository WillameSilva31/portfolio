import { useSyncExternalStore } from 'react'

/**
 * Estado da animação de entrada (data-model.md › IntroState), compartilhado entre
 * `SamuraiIntro` (quem toca) e a Home (textos e samurai parado).
 * `textsRevealed` marca o pouso: a partir dele os textos da Home surgem.
 */
export type IntroPhase = 'idle' | 'playing' | 'done'
export type IntroSnapshot = { phase: IntroPhase; textsRevealed: boolean }

let snapshot: IntroSnapshot = { phase: 'idle', textsRevealed: false }
const listeners = new Set<() => void>()

export function setIntro(next: Partial<IntroSnapshot>) {
  snapshot = { ...snapshot, ...next }
  listeners.forEach((l) => l())
}

export function useIntro(): IntroSnapshot {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    () => snapshot,
    () => snapshot,
  )
}
