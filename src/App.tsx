import { DesktopLayout } from './components/layout/DesktopLayout'
import { MobileLayout } from './components/layout/MobileLayout'
import { useIsDesktop } from './hooks/useIsDesktop'

/**
 * Escolhe o layout pelo limite de 1024px. O hash (#projetos…) guarda a tela atual,
 * então trocar de modo preserva a posição (contracts/navigation.md › Troca de modo).
 */
export default function App() {
  return useIsDesktop() ? <DesktopLayout /> : <MobileLayout />
}
