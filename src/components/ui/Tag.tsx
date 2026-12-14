type Props = { children: string; tone?: 'light' | 'dark' }

/**
 * Tag de tecnologia (design.md › Tag).
 * `light`: sobre fundo creme (borda e texto escuros); `dark`: sobre fundo escuro.
 */
export function Tag({ children, tone = 'light' }: Props) {
  const colors = tone === 'light' ? 'border-ink text-ink' : 'border-cream text-cream'
  return (
    <li className={`rounded border px-2.5 py-[5px] font-body text-[13px] leading-[15px] ${colors}`}>
      {children}
    </li>
  )
}

export function TagList({ tags, tone }: { tags: string[]; tone?: 'light' | 'dark' }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <Tag key={tag} tone={tone}>
          {tag}
        </Tag>
      ))}
    </ul>
  )
}
