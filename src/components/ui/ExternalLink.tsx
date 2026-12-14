import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { uiText } from '../../content/uiText'

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'target' | 'rel'> & {
  href: string
  children: ReactNode
}

/** Link que abre em nova aba e avisa leitores de tela (spec FR-036). */
export function ExternalLink({ children, ...rest }: Props) {
  return (
    <a {...rest} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> {uiText.newTab}</span>
    </a>
  )
}
