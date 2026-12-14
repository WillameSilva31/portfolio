import { contact } from '../../content/contact'
import { ExternalLink } from '../ui/ExternalLink'

/** Canais de contato: rótulo em negrito + valor clicável (design.md › 07 · Contato). */
export function ContactChannels() {
  return (
    <ul className="flex flex-col gap-2.5 text-[17px] leading-[1.4]">
      {contact.channels.map((c) => {
        const text = (
          <>
            <strong>{c.label}:</strong> {c.display}
          </>
        )
        const className = 'underline-offset-4 hover:underline break-words'
        return (
          <li key={c.kind}>
            {c.newTab ? (
              <ExternalLink href={c.href} className={className}>
                {text}
              </ExternalLink>
            ) : (
              <a href={c.href} className={className}>
                {text}
              </a>
            )}
          </li>
        )
      })}
    </ul>
  )
}
