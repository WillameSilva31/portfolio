import { useEffect, useId, useRef, useState, type MouseEvent } from 'react'
import { education } from '../../content/education'
import { site } from '../../content/site'
import { uiText } from '../../content/uiText'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { SectionTitle } from '../ui/SectionTitle'
import { screenInner, screenTop } from './screenStyles'

const cardBase = 'flex flex-col rounded-[5px] bg-ink p-7 text-cream shadow-hard'
const card = `on-dark ${cardBase}`

/** Espera entre soltar o clique e abrir a pasta, para ver o cartão subir de novo (FR-032). */
const OPEN_DELAY_MS = 1000
/** Quanto tempo o cartão fica afundado quando acionado pelo teclado (Enter). */
const KEY_PRESS_MS = 150

/**
 * Cartão "Certificados em destaque" como botão da pasta de certificados (spec FR-032):
 * mouse por cima → sobe sobre a base escura; pressionado (mouse ou Enter) → afunda nela e
 * volta ao soltar. Com "reduzir movimento", não se desloca: só clareia. O anel de foco fica
 * no vermelho padrão (fora do cartão, sobre o creme), por isso sem `on-dark`.
 */
const certificatesCard = `${cardBase} gap-3 cursor-pointer transition-[translate,box-shadow] duration-150 ease-out
  motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-hard-raised
  motion-safe:active:translate-y-1.5 motion-safe:active:shadow-hard-pressed
  motion-safe:data-pressed:translate-y-1.5 motion-safe:data-pressed:shadow-hard-pressed
  motion-reduce:hover:brightness-125`

/** Atalhos do navegador para abrir links (Ctrl/⌘/Shift/Alt+clique, botão do meio). */
const usesBrowserShortcut = (e: MouseEvent) => e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey

function CertificatesCard() {
  const titleId = useId()
  const newTabId = useId()
  const reducedMotion = useReducedMotion()
  const [pressed, setPressed] = useState(false)
  const timers = useRef<number[]>([])
  const opening = useRef(false)

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), [])

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    // Sem animação para ver, ou atalho do navegador: o link abre na hora, normalmente.
    if (reducedMotion || usesBrowserShortcut(e)) return
    e.preventDefault()
    if (opening.current) return
    opening.current = true
    // Clique do teclado (Enter) não ativa :active: afunda o cartão por um instante.
    if (e.detail === 0) {
      setPressed(true)
      timers.current.push(window.setTimeout(() => setPressed(false), KEY_PRESS_MS))
    }
    timers.current.push(
      window.setTimeout(() => {
        opening.current = false
        window.open(site.certificatesUrl, '_blank', 'noopener,noreferrer')
      }, OPEN_DELAY_MS),
    )
  }

  return (
    <a
      href={site.certificatesUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-labelledby={`${titleId} ${newTabId}`}
      data-pressed={pressed || undefined}
      onClick={onClick}
      className={certificatesCard}
    >
      <h3 id={titleId} className="text-[22px] font-bold text-white">
        {education.certificatesTitle}
      </h3>
      <ul className="flex list-disc flex-col gap-3 pl-5 text-[16px] leading-[1.5]">
        {education.certificates.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      <span id={newTabId} className="sr-only">
        {uiText.newTab}
      </span>
    </a>
  )
}

/** Tela 06 · Formação e certificados. */
export function EducationScreen() {
  return (
    <div className={`bg-cream ${screenTop}`}>
      <div className={screenInner}>
        <SectionTitle>{education.title}</SectionTitle>
        <div className="grid gap-10 lg:grid-cols-[498fr_558fr] lg:gap-16">
          <ul className="flex flex-col gap-7">
            {education.degrees.map((d) => (
              <li key={d.course} className={`${card} gap-1.5`}>
                <h3 className="text-[22px] font-bold text-white">{d.course}</h3>
                <p className="text-[15px] leading-[1.4] font-bold text-blood-on-dark">{d.institution}</p>
                <p className="text-[15px] leading-[1.4]">{d.period}</p>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-5">
            <CertificatesCard />
            <p className="text-[15px] leading-[1.4] font-bold text-ink">{education.certificatesCta}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
