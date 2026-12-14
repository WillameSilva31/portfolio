import { describe, expect, it, vi } from 'vitest'
import {
  INTRO_KEY,
  markIntroSeen,
  readIntroSeen,
  shouldPlayIntro,
  type IntroInput,
} from '../../src/intro/shouldPlayIntro'

/** contracts/intro.md › Regra de exibição. */

const first: IntroInput = {
  isDesktop: true,
  hash: '',
  prefersReducedMotion: false,
  alreadySeen: false,
  forceReplay: false,
}

describe('shouldPlayIntro', () => {
  it.each<[string, Partial<IntroInput>, boolean]>([
    ['1ª visita, computador, sem hash', {}, true],
    ['1ª visita com #home', { hash: '#home' }, true],
    ['2ª visita', { alreadySeen: true }, false],
    ['2ª visita com ?intro', { alreadySeen: true, forceReplay: true }, true],
    ['movimento reduzido', { prefersReducedMotion: true }, false],
    ['movimento reduzido mesmo com ?intro', { prefersReducedMotion: true, forceReplay: true }, false],
    ['celular', { isDesktop: false }, false],
    ['celular com ?intro', { isDesktop: false, forceReplay: true }, false],
    ['1ª visita por #projetos', { hash: '#projetos' }, false],
  ])('%s → %s', (_caso, input, expected) => {
    expect(shouldPlayIntro({ ...first, ...input })).toBe(expected)
  })
})

describe('chave samuraiIntroVista', () => {
  it('grava e lê "1"', () => {
    expect(readIntroSeen()).toBe(false)
    markIntroSeen()
    expect(localStorage.getItem(INTRO_KEY)).toBe('1')
    expect(readIntroSeen()).toBe(true)
  })

  it('localStorage inacessível conta como "não vista" e não lança erro', () => {
    const get = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('bloqueado')
    })
    const set = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('bloqueado')
    })
    expect(readIntroSeen()).toBe(false)
    expect(() => markIntroSeen()).not.toThrow()
    get.mockRestore()
    set.mockRestore()
  })
})
