/** Margens das telas (design.md › Palco e › Celular). */
export const screenX = 'px-5 sm:px-10 lg:px-16 xl:px-40'

/** No computador, reserva 88px embaixo para a paginação flutuante. */
export const screenY = 'py-16 lg:pt-12 lg:pb-[88px]'

/** Tela com conteúdo centralizado na vertical. */
export const screenBase = `flex min-h-full flex-col justify-center ${screenX} ${screenY}`

/** Largura máxima do conteúdo (janela do carrossel). */
export const contentWidth = 'w-full max-w-[1120px]'

/**
 * Bloco de conteúdo das telas Sobre a Contato: centralizado na horizontal, com o título
 * alinhado à sua borda esquerda e o texto interno à esquerda (spec FR-008).
 */
export const screenInner = `mx-auto flex flex-col ${contentWidth}`
