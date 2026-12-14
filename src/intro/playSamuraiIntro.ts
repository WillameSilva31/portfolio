/**
 * Animação de entrada do samurai, portada de `referencias/intro/samurai-intro.js`
 * (contracts/intro.md › Sequência). Diferenças em relação à referência:
 * - coordenadas na janela (sem palco fixo de 1440×900): a posição final vem de `getTarget`,
 *   lida a cada quadro, e os deslocamentos são proporcionais à janela;
 * - sem o elemento `flash` (nenhum quadro branco) e só com os sprites escuros p1–p6;
 * - a chave de "vista", os textos e o samurai parado ficam com quem chama (SamuraiIntro);
 * - `?t=<segundos>` (congelar um quadro) só em desenvolvimento.
 */
import p1 from '../assets/intro/p1.png'
import p2 from '../assets/intro/p2.png'
import p3 from '../assets/intro/p3.png'
import p4 from '../assets/intro/p4.png'
import p5 from '../assets/intro/p5.png'
import p6 from '../assets/intro/p6.png'

export type Box = { x: number; y: number; width: number; height: number }
export type IntroOptions = {
  getTarget: () => Box
  onTextReveal: () => void
  onDone: () => void
}

const SPRITES = [p1, p2, p3, p4, p5, p6]
const REF_W = 1440
const REF_H = 900
/** Pouso e início do surgimento dos textos. */
const LAND_AT = 4.5
/** Fim: textos já visíveis (≤ 6 s, SC-007). */
const END_AT = 5.5

const clamp = (v: number) => Math.max(0, Math.min(1, v))
const prog = (t: number, a: number, b: number) => clamp((t - a) / (b - a))
const lerp = (a: number, b: number, p: number) => a + (b - a) * p
const inOut = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2)
const out = (p: number) => 1 - Math.pow(1 - p, 3)

/** Carrega e decodifica os sprites antes de começar (sem quadros vazios). */
export function preloadSprites(): Promise<HTMLImageElement[]> {
  return Promise.all(
    SPRITES.map(async (src) => {
      const img = new Image()
      img.src = src
      try {
        await img.decode()
      } catch {
        // decode indisponível ou falhou: a imagem ainda pode ser exibida.
      }
      return img
    }),
  )
}

function div(css: string, parent: HTMLElement): HTMLDivElement {
  const d = document.createElement('div')
  d.style.cssText = css
  parent.appendChild(d)
  return d
}

export function playSamuraiIntro({ getTarget, onTextReveal, onDone }: IntroOptions): () => void {
  const root = div('position:fixed;inset:0;overflow:hidden;z-index:9999;pointer-events:none', document.body)
  root.setAttribute('aria-hidden', 'true')

  // Samurai atrás das metades pretas até o corte abrir.
  const stage = div('position:absolute;inset:0', root)
  const shadow = div(
    'position:absolute;left:0;top:0;width:300px;height:36px;margin:-18px 0 0 -150px;border-radius:50%;background:radial-gradient(#0007,#0000 70%)',
    stage,
  )
  const actor = div('position:absolute;left:0;top:0;width:600px;height:500px', stage)
  const poses = SPRITES.map((src) => {
    const img = new Image()
    img.src = src
    img.alt = ''
    img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;opacity:0'
    actor.appendChild(img)
    return img
  })

  // Duas metades da tela preta, separadas pela diagonal do corte.
  const half = (poly: string) =>
    div(`position:absolute;inset:-2px;background:#0a0a0a;clip-path:polygon(${poly})`, root)
  const top = half('0 0,100% 0,100% 18.3%,0 82.3%')
  const bottom = half('100% 18%,100% 100%,0 100%,0 82%')
  const slash = div(
    'position:absolute;left:50%;top:50%;height:10px;border-radius:50%;background:#fff;opacity:0;box-shadow:0 0 30px 8px #fff,0 0 70px 20px #d01515',
    root,
  )

  function render(t: number) {
    const W = window.innerWidth
    const H = window.innerHeight
    const k = Math.min(W / REF_W, H / REF_H)
    const target = getTarget()
    const finalScale = target.width / 600
    const FINAL = { x: target.x + 300 * finalScale, y: target.y + 480 * finalScale, s: finalScale }
    const START = { x: W / 2, y: (H * 870) / 900, s: 1.45 * k }

    // Pose: espada erguida até 2,3 s; corte (a mais longa) até 3,1 s; mortal; pouso.
    const pose = t < 2.3 ? 0 : t < 3.1 ? 1 : t < 3.95 ? 2 : t < 4.25 ? 3 : t < 4.5 ? 4 : 5
    poses.forEach((p, i) => (p.style.opacity = i === pose ? '1' : '0'))

    // Feixe: atravessa uma única vez (0,6–1,0 s) e some até 1,45 s.
    const cut = prog(t, 0.6, 1)
    const ang = (Math.atan2(H * 0.64, -W) * 180) / Math.PI
    slash.style.width = `${Math.hypot(W, H * 0.64) * 1.1}px`
    slash.style.opacity = String(t < 0.6 ? 0 : 1 - prog(t, 1.1, 1.45))
    slash.style.transform = `translate(-50%,-50%) rotate(${ang}deg) scaleX(${out(cut)})`

    const open = inOut(prog(t, 1.1, 2.1))
    top.style.transform = `translate(${-8 * open}%,${-100 * open}%)`
    bottom.style.transform = `translate(${8 * open}%,${100 * open}%)`

    // Mortal: arco até o canto, diminuindo para dar profundidade.
    const jump = prog(t, 3.1, 3.95)
    const j = inOut(jump)
    const air = Math.sin(Math.PI * jump)
    let x = lerp(START.x, FINAL.x, j)
    const ground = lerp(START.y, FINAL.y, j)
    let y = ground - 430 * k * air
    const s = lerp(START.s, FINAL.s, out(jump))
    let sx = s
    let sy = s
    let rot = 0
    let ox = 300
    let oy = 480
    if (pose === 0) x += 30 * k * inOut(prog(t, 2.05, 2.3))
    if (pose === 1) {
      const lunge = out(prog(t, 2.3, 2.5))
      const crouch = inOut(prog(t, 2.85, 3.1))
      x -= 70 * k * lunge * (1 - crouch)
      sy *= 1 - 0.1 * crouch
      sx *= 1 + 0.06 * crouch
    }
    if (pose === 2) {
      ox = 300
      oy = 250
      y -= 230 * s - (230 * s - 110 * s) * jump * jump * jump
      rot = -180 + 360 * inOut(jump)
    }
    if (pose >= 3) {
      const hit = 1 - out(prog(t, 3.95, 4.25))
      sy *= 1 - 0.14 * hit
      sx *= 1 + 0.1 * hit
    }
    actor.style.transformOrigin = `${ox}px ${oy}px`
    actor.style.transform = `translate(${x - ox}px,${y - oy}px) rotate(${rot}deg) scale(${sx},${sy})`

    shadow.style.transform = `translate(${x}px,${ground}px) scale(${s * (1 - 0.5 * air)})`
    shadow.style.opacity = String(prog(t, 2.0, 2.3) * (1 - prog(t, 4.3, 4.5)))
  }

  const frozen = import.meta.env.DEV ? new URLSearchParams(window.location.search).get('t') : null
  let raf = 0
  let start: number | null = null
  let revealed = false
  let finished = false

  function loop(now: number) {
    start ??= now
    const t = (now - start) / 1000
    render(t)
    if (!revealed && t >= LAND_AT) {
      revealed = true
      onTextReveal()
    }
    if (t >= END_AT) {
      finished = true
      root.remove()
      onDone()
      return
    }
    raf = requestAnimationFrame(loop)
  }

  if (frozen !== null) render(Number(frozen))
  else raf = requestAnimationFrame(loop)

  return () => {
    cancelAnimationFrame(raf)
    root.remove()
    if (!finished && frozen === null) onDone()
  }
}
