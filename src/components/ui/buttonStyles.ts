export type ButtonVariant = 'primary' | 'secondary'

const base =
  'inline-flex items-center justify-center rounded-[5px] px-6 font-body text-[17px] font-bold leading-5 transition-colors'

const variants: Record<ButtonVariant, string> = {
  primary: 'h-11 bg-ink text-cream hover:bg-black disabled:cursor-not-allowed disabled:opacity-70',
  secondary: 'h-12 border-2 border-ink text-ink hover:bg-ink hover:text-cream',
}

/** Classes dos botões primário e secundário (referencias/design.md › Botões). */
export function buttonClass(variant: ButtonVariant = 'primary', extra = '') {
  return `${base} ${variants[variant]} ${extra}`.trim()
}
