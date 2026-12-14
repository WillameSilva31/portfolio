import { useMediaQuery } from './useMediaQuery'

/** Limite único entre os modos (spec › Definições; research.md R4). */
export const DESKTOP_QUERY = '(min-width: 1024px)'

/** `true` no modo computador (≥ 1024px), `false` no modo celular. */
export function useIsDesktop(): boolean {
  return useMediaQuery(DESKTOP_QUERY)
}
