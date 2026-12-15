type Tone = 'light' | 'dark'
/** `sm`: tags menores para caber sem rolagem (spec 002 FR-076); nunca abaixo de 11px (FR-004a). */
type Size = 'md' | 'sm'

type Props = { children: string; tone?: Tone; size?: Size }

const sizes: Record<Size, string> = {
  md: 'px-2.5 py-[5px] text-[13px] leading-[15px]',
  sm: 'px-2 py-[3px] short:py-px text-[11px] leading-[13px] lg:text-[clamp(11px,1.6dvh,13px)] lg:leading-[1.2]',
}

/**
 * Tag de tecnologia (design.md › Tag).
 * `light`: sobre fundo creme (borda e texto escuros); `dark`: sobre fundo escuro.
 */
export function Tag({ children, tone = 'light', size = 'md' }: Props) {
  const colors = tone === 'light' ? 'border-ink text-ink' : 'border-cream text-cream'
  return <li className={`rounded border font-body ${sizes[size]} ${colors}`}>{children}</li>
}

export function TagList({ tags, tone, size }: { tags: string[]; tone?: Tone; size?: Size }) {
  return (
    <ul className={`flex flex-wrap ${size === 'sm' ? 'gap-1.5' : 'gap-2'}`}>
      {tags.map((tag) => (
        <Tag key={tag} tone={tone} size={size}>
          {tag}
        </Tag>
      ))}
    </ul>
  )
}
