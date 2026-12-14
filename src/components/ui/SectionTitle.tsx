import { forwardRef } from 'react'

type Props = { children: string; id?: string; className?: string }

/**
 * Título de seção: Shojumaru 52px no computador, 36px no celular.
 * `tabIndex={-1}` permite mover o foco para ele ao trocar de tela.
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
      className={`font-display text-[36px] leading-tight font-normal lg:text-[52px] lg:leading-[69px] ${className}`}
    >
      {children}
    </h2>
  )
})
