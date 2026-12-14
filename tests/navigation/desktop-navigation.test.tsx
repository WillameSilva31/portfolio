import { act, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import App from '../../src/App'
import { Pagination } from '../../src/components/layout/Pagination'
import { setIntro } from '../../src/intro/introStore'

/** contracts/navigation.md › Modo computador (≥ 1024px). */

const position = () => screen.getByTestId('pagination-label')
const menu = () => screen.getByRole('navigation')

describe('navegação no computador', () => {
  it('abre na Home com "01 / 07 Home" e "Tela anterior" desabilitada', () => {
    render(<App />)
    expect(position()).toHaveTextContent('01 / 07 Home')
    expect(screen.getByRole('button', { name: 'Tela anterior' })).toBeDisabled()
  })

  it('clicar em "Projetos" no menu troca a tela, destaca o item e atualiza o endereço', async () => {
    render(<App />)
    const link = within(menu()).getByRole('link', { name: 'Projetos' })
    await userEvent.click(link)
    expect(position()).toHaveTextContent('04 / 07 Projetos')
    expect(link).toHaveAttribute('aria-current', 'page')
    expect(window.location.hash).toBe('#projetos')
  })

  it('"Próxima tela" e "Tela anterior" avançam e voltam uma tela', async () => {
    render(<App />)
    await userEvent.click(within(menu()).getByRole('link', { name: 'Experiência' }))
    await userEvent.click(screen.getByRole('button', { name: 'Próxima tela' }))
    expect(position()).toHaveTextContent('04 / 07 Projetos')
    await userEvent.click(screen.getByRole('button', { name: 'Tela anterior' }))
    expect(position()).toHaveTextContent('03 / 07 Experiência')
  })

  it('em Contato, "Próxima tela" fica desabilitada e o botão Contato fica marcado como atual', async () => {
    render(<App />)
    const contato = within(menu()).getByRole('link', { name: 'Contato' })
    await userEvent.click(contato)
    expect(position()).toHaveTextContent('07 / 07 Contato')
    expect(screen.getByRole('button', { name: 'Próxima tela' })).toBeDisabled()
    expect(contato).toHaveAttribute('aria-current', 'page')
  })

  it('setas ← e → trocam de tela, sem passar das pontas', () => {
    render(<App />)
    fireEvent.keyDown(window, { key: 'ArrowLeft' })
    expect(position()).toHaveTextContent('01 / 07 Home')
    fireEvent.keyDown(window, { key: 'ArrowRight' })
    expect(position()).toHaveTextContent('02 / 07 Sobre')
    fireEvent.keyDown(window, { key: 'ArrowLeft' })
    expect(position()).toHaveTextContent('01 / 07 Home')
  })

  it('setas com tecla modificadora ou com foco em campo de texto não trocam de tela', () => {
    render(<App />)
    fireEvent.keyDown(window, { key: 'ArrowRight', altKey: true })
    expect(position()).toHaveTextContent('01 / 07 Home')

    const input = document.createElement('input')
    document.body.appendChild(input)
    input.focus()
    fireEvent.keyDown(input, { key: 'ArrowRight' })
    expect(position()).toHaveTextContent('01 / 07 Home')
    input.remove()
  })

  it('"Voltar" do navegador (popstate) mostra a tela do endereço', () => {
    render(<App />)
    act(() => {
      window.history.replaceState(null, '', '#sobre')
      window.dispatchEvent(new PopStateEvent('popstate'))
    })
    expect(position()).toHaveTextContent('02 / 07 Sobre')
  })

  it('abrir um endereço com #contato abre direto em Contato', () => {
    window.history.replaceState(null, '', '/#contato')
    render(<App />)
    expect(position()).toHaveTextContent('07 / 07 Contato')
  })

  it('endereço com identificador desconhecido abre a Home e vira #home', () => {
    window.history.replaceState(null, '', '/#blog')
    render(<App />)
    expect(position()).toHaveTextContent('01 / 07 Home')
    expect(window.location.hash).toBe('#home')
  })

  it('"Ver projetos" leva à tela Projetos', async () => {
    render(<App />)
    await userEvent.click(screen.getByRole('button', { name: 'Ver projetos' }))
    expect(position()).toHaveTextContent('04 / 07 Projetos')
  })

  it('telas fora da vista ficam inertes', async () => {
    render(<App />)
    const sobre = document.querySelector('[data-screen="sobre"]')!
    expect(sobre).toHaveAttribute('inert')
    await userEvent.click(within(menu()).getByRole('link', { name: 'Sobre' }))
    expect(sobre).not.toHaveAttribute('inert')
    expect(document.querySelector('[data-screen="home"]')).toHaveAttribute('inert')
  })
})

describe('paginação e animação de entrada (spec FR-067)', () => {
  afterEach(() => act(() => setIntro({ phase: 'idle', textsRevealed: false })))

  it('fica oculta enquanto a animação toca e aparece quando ela termina', () => {
    render(<App />)
    act(() => setIntro({ phase: 'playing', textsRevealed: false }))
    expect(screen.getByTestId('pagination')).toHaveClass('invisible', 'opacity-0')
    act(() => setIntro({ phase: 'done', textsRevealed: true }))
    expect(screen.getByTestId('pagination')).toHaveClass('visible', 'opacity-100')
  })

  it('sem animação (fase idle), aparece desde o início', () => {
    act(() => setIntro({ phase: 'idle', textsRevealed: false }))
    render(<Pagination index={0} onPrev={() => {}} onNext={() => {}} />)
    expect(screen.getByTestId('pagination')).toHaveClass('visible', 'opacity-100')
  })
})
