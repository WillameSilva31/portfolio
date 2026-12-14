import type { MouseEvent } from 'react'
import { screens } from '../../content/screens'
import { site } from '../../content/site'
import type { ScreenId } from '../../content/types'

type Props = { currentId: ScreenId; onNavigate: (id: ScreenId) => void }

/** Navbar do computador (design.md › Navbar; spec FR-010). */
export function Navbar({ currentId, onNavigate }: Props) {
  const go = (id: ScreenId) => (event: MouseEvent) => {
    event.preventDefault()
    onNavigate(id)
  }

  return (
    <header className="on-dark flex h-[72px] shrink-0 items-center justify-between bg-ink px-10 xl:px-20">
      <a href="#home" onClick={go('home')} className="font-display text-[22px] text-cream">
        {site.ownerName}
      </a>
      <nav>
        <ul className="flex items-center gap-6 xl:gap-9">
          {screens
            .filter((s) => s.menuLabel)
            .map((s) => {
              const active = s.id === currentId
              if (s.id === 'contato') {
                return (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      onClick={go(s.id)}
                      aria-current={active ? 'page' : undefined}
                      className={`relative inline-flex h-11 items-center rounded-[5px] bg-blood px-6 text-[17px] font-bold text-cream hover:brightness-110 ${
                        active
                          ? 'after:absolute after:inset-x-0 after:-bottom-[7px] after:h-[2px] after:bg-blood-on-dark'
                          : ''
                      }`}
                    >
                      {s.menuLabel}
                    </a>
                  </li>
                )
              }
              return (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    onClick={go(s.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`text-[15px] leading-[1.4] font-bold hover:underline ${
                      active ? 'text-blood-on-dark' : 'text-cream'
                    }`}
                  >
                    {s.menuLabel}
                  </a>
                </li>
              )
            })}
        </ul>
      </nav>
    </header>
  )
}
