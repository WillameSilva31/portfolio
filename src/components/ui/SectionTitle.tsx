import { forwardRef } from 'react'

type Props = { children: string; id?: string; className?: string }

/**
 * Título de seção: Shojumaru com tamanho fixo por faixa (`--title-size`: 52px no computador,
 * 26px no celular; spec 002 FR-010 a FR-012). `tabIndex={-1}` permite mover o foco para ele.
 */
export const SectionTitle = forwardRef<HTMLHeadingElement, Props>(function SectionTitle(
  { children, id, className = '' },
  ref,
) {
  return (
    <h2
      ref={ref}
      id={id}
      tabIndex={-1}
      data-screen-title=""
      className={`font-display text-[length:var(--title-size)] leading-[1.3] font-normal ${className}`}
    >
      {children}
    </h2>
  )
})
