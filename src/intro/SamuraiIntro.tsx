import { useLayoutEffect } from 'react'
import { setIntro } from './introStore'
import { playSamuraiIntro, preloadSprites, type Box } from './playSamuraiIntro'
import { readIntroInput, shouldPlayIntro } from './shouldPlayIntro'

/** Se os sprites demorarem mais que isso, o conteúdo aparece sem animação. */
const PRELOAD_LIMIT_MS = 3000

/** Decidido uma vez por carregamento de página (o StrictMode monta efeitos duas vezes). */
let decision: boolean | null = null

function removeCover() {
  document.getElementById('intro-cover')?.remove()
}

function targetBox(): Box {
  const el = document.querySelector('[data-samurai]')
  if (el) {
    const r = el.getBoundingClientRect()
    if (r.width > 0) return { x: r.left, y: r.top, width: r.width, height: r.height }
  }
  // Sem o samurai na tela (ex.: virou celular): proporção do design.md em 1440×900.
  const w = Math.min(window.innerWidth * 0.219, 316)
  return { x: window.innerWidth - window.innerWidth * 0.064 - w, y: window.innerHeight * 0.71 - w * 0.833, width: w, height: w * 0.833 }
}

/**
 * Toca a animação de entrada a cada carregamento da Home no computador, quando
 * `shouldPlayIntro` permite (contracts/intro.md).
 * A cobertura preta `#intro-cover` vem do `index.html` e é removida quando a animação
 * assume, ou de imediato se a animação não tocar.
 */
export function SamuraiIntro() {
  useLayoutEffect(() => {
    decision ??= shouldPlayIntro(readIntroInput())
    if (!decision) {
      removeCover()
      return
    }

    setIntro({ phase: 'playing', textsRevealed: false })
    let stop: (() => void) | null = null
    let cancelled = false
    const finish = () => setIntro({ phase: 'done', textsRevealed: true })

    const giveUp = window.setTimeout(() => {
      cancelled = true
      removeCover()
      finish()
    }, PRELOAD_LIMIT_MS)

    preloadSprites().then(() => {
      if (cancelled) return
      window.clearTimeout(giveUp)
      stop = playSamuraiIntro({
        getTarget: targetBox,
        onTextReveal: () => setIntro({ textsRevealed: true }),
        onDone: finish,
      })
      removeCover()
    })

    return () => {
      cancelled = true
      window.clearTimeout(giveUp)
      stop?.()
    }
  }, [])

  return null
}
