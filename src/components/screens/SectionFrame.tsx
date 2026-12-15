import type { ReactNode } from 'react'

type Props = {
  title: ReactNode
  children: ReactNode
  /** `top`: conteúdo logo abaixo do título (Formação no celular, spec 002 FR-082). */
  align?: 'center' | 'top'
  className?: string
}

/**
 * Moldura das seções Sobre a Contato (spec 002 FR-010 a FR-014; research R2).
 * Título em posição fixa no topo; abaixo, a área de conteúdo ocupa o resto da altura,
 * centraliza o conteúdo e reserva o espaço da paginação. `minmax(0,1fr)` deixa o conteúdo
 * encolher em vez de estourar a seção.
 */
export function SectionFrame({ title, children, align = 'center', className = '' }: Props) {
  return (
    <div className={`grid h-full min-h-0 grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)] ${className}`}>
      <div data-title-area="" className="px-[var(--title-inline)] pt-[var(--title-top)]">
        {title}
      </div>
      <div
        data-content-area=""
        data-align={align}
        // Margem lateral flexível: não precisa repetir a do título (fixa), só centralizar (FR-014).
        className={`flex min-h-0 flex-col items-center px-[max(24px,min(var(--title-inline),5vw))] pt-[var(--content-top)] pb-[var(--pagination-space)] ${
          align === 'top' ? 'justify-start' : 'justify-center'
        }`}
      >
        {children}
      </div>
    </div>
  )
}
