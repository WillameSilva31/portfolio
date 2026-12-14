/** Margens das telas (design.md › Palco e › Celular). */
export const screenX = 'px-5 sm:px-10 lg:px-16 xl:px-40'

/** No computador, reserva 88px embaixo para a paginação flutuante. */
export const screenY = 'py-16 lg:pt-12 lg:pb-[88px]'

/** Tela com conteúdo centralizado na vertical (Home e Sobre). */
export const screenBase = `flex min-h-full flex-col justify-center ${screenX} ${screenY}`

/**
 * Telas Experiência a Contato: o conteúdo começa no topo, para que o título fique sempre na
 * mesma posição (48px abaixo do menu no computador) ao trocar de tela (spec FR-009).
 */
export const screenTop = `flex min-h-full flex-col ${screenX} ${screenY}`

/** Largura máxima do conteúdo (janela do carrossel). */
export const contentWidth = 'w-full max-w-[1120px]'

/** Espaço entre o título e o conteúdo, igual em Experiência a Contato (spec FR-009). */
export const titleGap = 'gap-8'

/**
 * Bloco de conteúdo das telas Experiência a Contato: centralizado na horizontal, com o
 * título alinhado à sua borda esquerda e o texto interno à esquerda (spec FR-008, FR-009).
 */
export const screenInner = `mx-auto flex flex-col ${titleGap} ${contentWidth}`
