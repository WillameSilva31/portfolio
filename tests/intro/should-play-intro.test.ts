import { describe, expect, it } from 'vitest'
import { shouldPlayIntro, type IntroInput } from '../../src/intro/shouldPlayIntro'

/** contracts/intro.md › Regra de exibição (toca a cada carregamento da Home no computador). */

const home: IntroInput = { isDesktop: true, hash: '', prefersReducedMotion: false }

describe('shouldPlayIntro', () => {
  it.each<[string, Partial<IntroInput>, boolean]>([
    ['computador, sem hash (abrir ou F5)', {}, true],
    ['computador, #home', { hash: '#home' }, true],
    ['movimento reduzido', { prefersReducedMotion: true }, false],
    ['celular', { isDesktop: false }, false],
    ['abrir ou atualizar em #projetos', { hash: '#projetos' }, false],
  ])('%s → %s', (_caso, input, expected) => {
    expect(shouldPlayIntro({ ...home, ...input })).toBe(expected)
  })

  it('não depende de visitas anteriores: dá o mesmo resultado a cada carregamento', () => {
    expect([1, 2, 3].map(() => shouldPlayIntro(home))).toEqual([true, true, true])
  })
})
