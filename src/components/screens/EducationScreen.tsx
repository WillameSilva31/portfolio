import { useId } from 'react'
import { education } from '../../content/education'
import { site } from '../../content/site'
import { uiText } from '../../content/uiText'
import { SectionTitle } from '../ui/SectionTitle'
import { screenBase, screenInner } from './screenStyles'

const cardBase = 'flex flex-col rounded-[5px] bg-ink p-7 text-cream shadow-hard'
const card = `on-dark ${cardBase}`

/**
 * Cartão "Certificados em destaque" como botão da pasta de certificados (spec FR-032):
 * mouse por cima → sobe sobre a base escura; pressionado → afunda nela e volta ao soltar.
 * Com "reduzir movimento", não se desloca: só clareia. O anel de foco fica no vermelho
 * padrão (fora do cartão, sobre o creme), por isso sem `on-dark`.
 */
const certificatesCard = `${cardBase} gap-3 cursor-pointer transition-[translate,box-shadow] duration-150 ease-out
  motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-hard-raised
  motion-safe:active:translate-y-1.5 motion-safe:active:shadow-hard-pressed
  motion-reduce:hover:brightness-125`

/** Tela 06 · Formação e certificados. */
export function EducationScreen() {
  const titleId = useId()
  const newTabId = useId()
  return (
    <div className={`bg-cream ${screenBase}`}>
      <div className={`gap-8 ${screenInner}`}>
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
            <a
              href={site.certificatesUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-labelledby={`${titleId} ${newTabId}`}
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
            <p className="text-[15px] leading-[1.4] font-bold text-ink">{education.certificatesCta}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
