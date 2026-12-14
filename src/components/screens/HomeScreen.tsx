import type { CSSProperties } from 'react'
import { home } from '../../content/home'
import { site } from '../../content/site'
import type { ScreenId } from '../../content/types'
import { useIsDesktop } from '../../hooks/useIsDesktop'
import { BreathingSamurai } from '../../intro/BreathingSamurai'
import { useIntro } from '../../intro/introStore'
import { Button, ExternalLinkButton } from '../ui/Button'
import { screenBase } from './screenStyles'

type Props = { onNavigate: (id: ScreenId) => void }

type Reveal = { className: string; style?: CSSProperties }

/**
 * Durante a animação de entrada os textos ficam transparentes (mas no DOM e acessíveis) e
 * surgem em sequência no pouso, ~150 ms entre eles (contracts/intro.md › Sequência).
 */
function useReveal(): (order: number) => Reveal {
  const { phase, textsRevealed } = useIntro()
  const hidden = phase === 'playing' && !textsRevealed
  return (order) =>
    phase === 'idle'
      ? { className: '' }
      : {
          className: `transition-opacity duration-500 ease-out ${hidden ? 'opacity-0' : 'opacity-100'}`,
          style: { transitionDelay: hidden ? '0ms' : `${order * 150}ms` },
        }
}

/** Tela 01 · Home (design.md › 01 · Home). Fundo creme, sem bambu. */
export function HomeScreen({ onNavigate }: Props) {
  const isDesktop = useIsDesktop()
  const reveal = useReveal()
  const [tagline, title, subtitle, actions] = [0, 1, 2, 3].map(reveal)

  return (
    <div className={`relative gap-6 bg-cream ${screenBase}`}>
      {isDesktop && <BreathingSamurai desktop />}
      <p className={`relative text-[15px] leading-[1.4] text-muted ${tagline.className}`} style={tagline.style}>
        {home.tagline}
      </p>
      <h1
        tabIndex={-1}
        data-screen-title=""
        className={`relative max-w-[1026px] font-display text-[clamp(28px,8.4vw,44px)] leading-[1.15] font-normal lg:text-[56px] ${title.className}`}
        style={title.style}
      >
        {home.title}
      </h1>
      <p
        className={`relative max-w-[720px] text-[18px] leading-[1.4] text-muted lg:text-[20px] ${subtitle.className}`}
        style={subtitle.style}
      >
        {home.subtitle}
      </p>
      <div className={`relative flex flex-wrap items-center gap-4 ${actions.className}`} style={actions.style}>
        <Button onClick={() => onNavigate(home.primaryCta.target)}>{home.primaryCta.label}</Button>
        <ExternalLinkButton href={site.resumeUrl}>{home.secondaryCta.label}</ExternalLinkButton>
      </div>
      {!isDesktop && <BreathingSamurai desktop={false} />}
    </div>
  )
}
