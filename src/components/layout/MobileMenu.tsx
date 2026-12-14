import { useEffect, useRef, type MouseEvent } from 'react'
import { screens } from '../../content/screens'
import { site } from '../../content/site'
import type { ScreenId } from '../../content/types'
import { uiText } from '../../content/uiText'

type Props = {
  open: boolean
  onToggle: (open: boolean) => void
  currentId: ScreenId
  onNavigate: (id: ScreenId) => void
}

/** Navbar do celular com menu recolhível (design.md › Celular). */
export function MobileMenu({ open, onToggle, currentId, onNavigate }: Props) {
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onToggle(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onToggle])

  const go = (id: ScreenId) => (event: MouseEvent) => {
    event.preventDefault()
    onNavigate(id)
  }

  return (
    <header className="on-dark sticky top-0 z-40 bg-ink">
      <div className="flex h-16 items-center justify-between px-5 sm:px-10">
        <a href="#home" onClick={go('home')} className="font-display text-[20px] text-cream">
          {site.ownerName}
        </a>
        <button
          ref={toggleRef}
          type="button"
          aria-expanded={open}
          aria-controls="menu-celular"
          aria-label={open ? uiText.closeMenu : uiText.openMenu}
          onClick={() => onToggle(!open)}
          className="grid size-11 place-items-center rounded-[5px] text-cream"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            {open ? (
              <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>
      {open && (
        <nav id="menu-celular" className="absolute inset-x-0 top-full max-h-[calc(100dvh-64px)] overflow-y-auto border-t border-cream/15 bg-ink px-5 pt-2 pb-6 shadow-card sm:px-10">
          <ul className="flex flex-col gap-1">
            {screens.map((s) => {
              const active = s.id === currentId
              const label = s.menuLabel ?? s.label
              const isContact = s.id === 'contato'
              return (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    onClick={go(s.id)}
                    aria-current={active ? 'page' : undefined}
                    className={
                      isContact
                        ? `mt-3 inline-flex h-11 items-center rounded-[5px] bg-blood px-6 text-[17px] font-bold text-cream ${
                            active ? 'underline decoration-blood-on-dark decoration-2 underline-offset-8' : ''
                          }`
                        : `block py-3 text-[17px] font-bold ${active ? 'text-blood-on-dark' : 'text-cream'}`
                    }
                  >
                    {label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      )}
    </header>
  )
}
