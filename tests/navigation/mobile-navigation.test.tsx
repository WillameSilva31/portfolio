import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from '../../src/App'
import { setViewportWidth } from '../setup'

/** contracts/navigation.md › Modo celular (< 1024px). */

describe('navegação no celular', () => {
  beforeEach(() => setViewportWidth(390))

  it('mostra as sete seções empilhadas, sem paginação', () => {
    render(<App />)
    for (const id of ['home', 'sobre', 'experiencia', 'projetos', 'habilidades', 'formacao', 'contato']) {
      expect(document.getElementById(id)).not.toBeNull()
    }
    expect(screen.queryByRole('button', { name: 'Próxima tela' })).toBeNull()
    expect(screen.queryByTestId('pagination-label')).toBeNull()
  })

  it('cada seção tem a altura de uma tela, sem rolagem interna (spec 002 FR-021)', () => {
    render(<App />)
    for (const section of document.querySelectorAll('main > section')) {
      expect(section.className).toContain('h-[calc(100dvh-var(--navbar-height))]')
      expect(section.className).toContain('overflow-clip')
    }
  })

  it('a navbar mostra só a marca e o menu hambúrguer (spec 002 FR-031)', () => {
    render(<App />)
    const header = screen.getByRole('banner')
    expect(screen.getByRole('button', { name: 'Abrir menu' })).toBeInTheDocument()
    expect(header.querySelectorAll('a')).toHaveLength(1)
  })

  it('o menu recolhível abre, rola até a seção escolhida e fecha', async () => {
    render(<App />)
    const toggle = screen.getByRole('button', { name: 'Abrir menu' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    expect(toggle).toHaveAccessibleName('Fechar menu')

    await userEvent.click(screen.getByRole('link', { name: 'Habilidades' }))
    expect(Element.prototype.scrollIntoView).toHaveBeenCalled()
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(window.location.hash).toBe('#habilidades')
  })

  it('Esc fecha o menu e devolve o foco ao botão', async () => {
    render(<App />)
    const toggle = screen.getByRole('button', { name: 'Abrir menu' })
    await userEvent.click(toggle)
    fireEvent.keyDown(document.activeElement ?? document.body, { key: 'Escape' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveFocus()
  })

  it('"Ver projetos" rola até a seção Projetos', async () => {
    render(<App />)
    await userEvent.click(screen.getByRole('button', { name: 'Ver projetos' }))
    expect(Element.prototype.scrollIntoView).toHaveBeenCalled()
  })
})
