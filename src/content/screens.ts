import type { Screen, ScreenId } from './types'

/** As sete telas, na ordem fixa (data-model.md › Screen). */
export const screens: readonly Screen[] = [
  { id: 'home', number: 1, label: 'Home', menuLabel: null },
  { id: 'sobre', number: 2, label: 'Sobre', menuLabel: 'Sobre' },
  { id: 'experiencia', number: 3, label: 'Experiência', menuLabel: 'Experiência' },
  { id: 'projetos', number: 4, label: 'Projetos', menuLabel: 'Projetos' },
  { id: 'habilidades', number: 5, label: 'Habilidades', menuLabel: 'Habilidades' },
  { id: 'formacao', number: 6, label: 'Formação', menuLabel: 'Formação' },
  { id: 'contato', number: 7, label: 'Contato', menuLabel: 'Contato' },
]

export const TOTAL_SCREENS = screens.length

const pad2 = (n: number) => String(n).padStart(2, '0')

/** Texto da paginação, ex.: "04 / 07 Projetos". */
export function paginationLabel(screen: Screen): string {
  return `${pad2(screen.number)} / ${pad2(TOTAL_SCREENS)} ${screen.label}`
}

export function indexOfScreen(id: ScreenId): number {
  return screens.findIndex((s) => s.id === id)
}

/** Converte um hash (`#projetos`) no índice da tela; desconhecido ou vazio → 0 (Home). */
export function indexFromHash(hash: string): number {
  const id = hash.replace(/^#/, '')
  const index = screens.findIndex((s) => s.id === id)
  return index === -1 ? 0 : index
}
