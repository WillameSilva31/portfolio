import type { ReactNode } from 'react'
import { contact } from '../../content/contact'
import { site } from '../../content/site'
import { ExternalLink } from '../ui/ExternalLink'
import { SectionTitle } from '../ui/SectionTitle'
import { screenBase, screenInner } from './screenStyles'

type Props = { channels?: ReactNode; form?: ReactNode }

/** Tela 07 · Contato: chamada, canais, rodapé e formulário. */
export function ContactScreen({ channels, form }: Props) {
  return (
    <div className={`bg-cream ${screenBase}`}>
      <div className={`gap-8 ${screenInner}`}>
        <SectionTitle>{contact.title}</SectionTitle>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div className="flex flex-col gap-5">
            <p className="text-[18px] leading-[1.55] text-muted">{contact.intro}</p>
            {channels}
            <footer className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-6 text-[13px] text-ink/80">
              <p>{site.footer}</p>
              {site.sourceRepoUrl && (
                <ExternalLink href={site.sourceRepoUrl} className="underline underline-offset-2">
                  {site.sourceRepoLabel}
                </ExternalLink>
              )}
            </footer>
          </div>
          <div className="flex flex-col justify-center">{form}</div>
        </div>
      </div>
    </div>
  )
}
