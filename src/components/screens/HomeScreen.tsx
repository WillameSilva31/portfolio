import { home } from '../../content/home'
import type { ScreenId } from '../../content/types'
import { site } from '../../content/site'
import { Button, ExternalLinkButton } from '../ui/Button'
import { screenBase } from './screenStyles'

type Props = { onNavigate: (id: ScreenId) => void }

/** Tela 01 · Home (design.md › 01 · Home). Fundo creme, sem bambu. */
export function HomeScreen({ onNavigate }: Props) {
  return (
    <div className={`relative gap-6 bg-cream ${screenBase}`}>
      <p className="text-[15px] leading-[1.4] text-muted">{home.tagline}</p>
      <h1
        tabIndex={-1}
        data-screen-title=""
        className="max-w-[1026px] font-display text-[clamp(28px,8.4vw,44px)] leading-[1.15] font-normal lg:text-[56px]"
      >
        {home.title}
      </h1>
      <p className="max-w-[720px] text-[18px] leading-[1.4] text-muted lg:text-[20px]">{home.subtitle}</p>
      <div className="flex flex-wrap items-center gap-4">
        <Button onClick={() => onNavigate(home.primaryCta.target)}>{home.primaryCta.label}</Button>
        <ExternalLinkButton href={site.resumeUrl}>{home.secondaryCta.label}</ExternalLinkButton>
      </div>
    </div>
  )
}
