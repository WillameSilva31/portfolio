import samurai from '../assets/intro/p6.png'
import { useIntro } from './introStore'

/**
 * Samurai parado no canto da Home (contracts/intro.md › Samurai parado). Decorativo.
 * - Computador: ~22% da largura (até 316px), a ~92px da direita e ~129px da base,
 *   "respirando" (escala 1 → 1,02 em 4 s; desligado com movimento reduzido).
 * - Celular: 140px, estático, no fluxo abaixo dos botões (não cobre nada).
 */
export function BreathingSamurai({ desktop }: { desktop: boolean }) {
  const { phase } = useIntro()
  if (!desktop) {
    return <img src={samurai} alt="" width={600} height={500} className="mt-4 w-[140px] self-end" />
  }
  return (
    <img
      src={samurai}
      alt=""
      width={600}
      height={500}
      data-samurai=""
      className={`pointer-events-none absolute right-[6.4%] bottom-[15.6%] h-auto w-[min(21.9vw,316px)] origin-bottom motion-safe:animate-breathe ${
        phase === 'playing' ? 'invisible' : ''
      }`}
    />
  )
}
