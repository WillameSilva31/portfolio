/**
 * Regra de exibição da animação de entrada (contracts/intro.md).
 *
 * ATENÇÃO: o script inline de `index.html` (cobertura preta do primeiro quadro) repete estas
 * mesmas condições. Ao mudar uma, mude a outra.
 */

export const INTRO_KEY = 'samuraiIntroVista'

export type IntroInput = {
  /** Largura ≥ 1024px. */
  isDesktop: boolean
  hash: string
  prefersReducedMotion: boolean
  /** `localStorage.samuraiIntroVista === '1'` (erro de acesso → false). */
  alreadySeen: boolean
  /** URL com `?intro`. */
  forceReplay: boolean
}

export function shouldPlayIntro(i: IntroInput): boolean {
  const atHome = i.hash === '' || i.hash === '#' || i.hash === '#home'
  return i.isDesktop && atHome && !i.prefersReducedMotion && (!i.alreadySeen || i.forceReplay)
}

export function readIntroSeen(): boolean {
  try {
    return localStorage.getItem(INTRO_KEY) === '1'
  } catch {
    return false
  }
}

export function markIntroSeen(): void {
  try {
    localStorage.setItem(INTRO_KEY, '1')
  } catch {
    // Sem acesso ao armazenamento: a animação poderá tocar de novo. Sem outro efeito.
  }
}

/** Lê do navegador as entradas da regra. */
export function readIntroInput(): IntroInput {
  return {
    isDesktop: window.matchMedia('(min-width: 1024px)').matches,
    hash: window.location.hash,
    prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    alreadySeen: readIntroSeen(),
    forceReplay: new URLSearchParams(window.location.search).has('intro'),
  }
}
