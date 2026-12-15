import type { ReactNode } from 'react'
import { contact } from '../../content/contact'
import { site } from '../../content/site'
import { useIsDesktop } from '../../hooks/useIsDesktop'
import { ExternalLink } from '../ui/ExternalLink'
import { SectionTitle } from '../ui/SectionTitle'
import { SectionFrame } from './SectionFrame'
import { contentWidth } from './screenStyles'

type Props = { channels?: ReactNode; form?: ReactNode }

function Footer() {
  return (
    <footer className="flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-ink/80 lg:mt-auto lg:pt-6 lg:text-[13px]">
      <p>{site.footer}</p>
      {site.sourceRepoUrl && (
        <ExternalLink href={site.sourceRepoUrl} className="underline underline-offset-2">
          {site.sourceRepoLabel}
        </ExternalLink>
      )}
    </footer>
  )
}

/**
 * Tela 07 · Contato. Computador: texto e contatos à esquerda, formulário à direita (FR-090).
 * Celular: formulário primeiro, depois texto, contatos e rodapé, compactos (spec 002 FR-091).
 */
export function ContactScreen({ channels, form }: Props) {
  const isDesktop = useIsDesktop()
  const intro = (
    <p className="text-[13px] leading-[1.45] text-muted lg:text-[clamp(15px,2.3dvh,18px)] lg:leading-[1.55]">
      {contact.intro}
    </p>
  )

  return (
    <SectionFrame className="bg-cream" title={<SectionTitle>{contact.title}</SectionTitle>}>
      {isDesktop ? (
        <div className={`grid grid-cols-2 gap-20 ${contentWidth}`}>
          <div className="flex flex-col gap-[clamp(10px,2.4dvh,20px)]">
            {intro}
            {channels}
            <Footer />
          </div>
          <div className="flex flex-col justify-center">{form}</div>
        </div>
      ) : (
        <div data-testid="contact-mobile" className="flex w-full max-w-[420px] flex-col gap-3 short:gap-2">
          {form}
          {intro}
          {channels}
          <Footer />
        </div>
      )}
    </SectionFrame>
  )
}
