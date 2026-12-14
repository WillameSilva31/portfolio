import { paginationLabel, screens } from '../../content/screens'
import { uiText } from '../../content/uiText'
import { useIntro } from '../../intro/introStore'

type Props = { index: number; onPrev: () => void; onNext: () => void }

function Chevron({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg width="8" height="14" viewBox="0 0 8 14" aria-hidden="true" focusable="false">
      <path
        d={dir === 'left' ? 'M7 1 1 7l6 6' : 'M1 1l6 6-6 6'}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const arrow =
  'grid size-8 place-items-center rounded-full text-cream hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent'

/**
 * Paginação flutuante do computador (design.md › Paginação flutuante).
 * Oculta enquanto a animação de entrada toca; surge com fade ao fim dela (spec FR-067).
 */
export function Pagination({ index, onPrev, onNext }: Props) {
  const hidden = useIntro().phase === 'playing'
  return (
    <div
      data-testid="pagination"
      className={`on-dark fixed bottom-6 left-1/2 z-30 flex h-10 -translate-x-1/2 items-center gap-3 rounded-[30px] bg-ink px-3 shadow-card transition-[opacity,visibility] duration-500 ${hidden ? 'invisible opacity-0' : 'visible opacity-100'}`}
    >
      <button type="button" className={arrow} onClick={onPrev} disabled={index === 0} aria-label={uiText.previousScreen}>
        <Chevron dir="left" />
      </button>
      <p data-testid="pagination-label" aria-live="polite" className="min-w-[150px] text-center text-[14px] font-bold whitespace-pre text-cream">
        {paginationLabel(screens[index])}
      </p>
      <button
        type="button"
        className={arrow}
        onClick={onNext}
        disabled={index === screens.length - 1}
        aria-label={uiText.nextScreen}
      >
        <Chevron dir="right" />
      </button>
    </div>
  )
}
