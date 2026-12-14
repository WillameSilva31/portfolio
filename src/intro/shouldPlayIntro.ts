/**
 * Regra de exibição da animação de entrada (contracts/intro.md).
 * Avaliada uma vez por carregamento da página: abrir ou atualizar (F5) a Home toca de novo.
 *
 * ATENÇÃO: o script inline de `index.html` (cobertura preta do primeiro quadro) repete estas
 * mesmas condições. Ao mudar uma, mude a outra.
 */

export type IntroInput = {
  /** Largura ≥ 1024px. */
  isDesktop: boolean
  hash: string
  prefersReducedMotion: boolean
}

export function shouldPlayIntro(i: IntroInput): boolean {
  const atHome = i.hash === '' || i.hash === '#' || i.hash === '#home'
  return i.isDesktop && atHome && !i.prefersReducedMotion
}

/** Lê do navegador as entradas da regra. */
export function readIntroInput(): IntroInput {
  return {
    isDesktop: window.matchMedia('(min-width: 1024px)').matches,
    hash: window.location.hash,
    prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  }
}
