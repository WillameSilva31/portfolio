import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { ProjectsScreen } from '../../src/components/screens/ProjectsScreen'
import { setViewportWidth } from '../setup'

/** spec US3 / FR-040 a FR-044; data-model.md › CarouselState. */

const cards = () => within(screen.getByTestId('project-list')).getAllByRole('article')
const inertState = () => cards().map((c) => c.closest('li')!.hasAttribute('inert'))

describe('carrossel de projetos no computador', () => {
  it('começa em "1–3 de 6" com "Projetos anteriores" desabilitada', () => {
    render(<ProjectsScreen />)
    expect(screen.getByTestId('carousel-counter')).toHaveTextContent('1–3 de 6')
    expect(screen.getByRole('button', { name: 'Projetos anteriores' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Próximos projetos' })).toBeEnabled()
    expect(inertState()).toEqual([false, false, false, true, true, true])
  })

  it('"Próximos projetos" mostra "4–6 de 6", se desabilita e devolve o foco à outra seta', async () => {
    render(<ProjectsScreen />)
    const next = screen.getByRole('button', { name: 'Próximos projetos' })
    await userEvent.click(next)
    expect(screen.getByTestId('carousel-counter')).toHaveTextContent('4–6 de 6')
    expect(next).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Projetos anteriores' })).toHaveFocus()
    expect(inertState()).toEqual([true, true, true, false, false, false])
  })

  it('as setas funcionam pelo teclado', async () => {
    render(<ProjectsScreen />)
    screen.getByRole('button', { name: 'Próximos projetos' }).focus()
    await userEvent.keyboard('{Enter}')
    expect(screen.getByTestId('carousel-counter')).toHaveTextContent('4–6 de 6')
    await userEvent.keyboard(' ')
    expect(screen.getByTestId('carousel-counter')).toHaveTextContent('1–3 de 6')
  })
})

/** spec 002 FR-072; data-model.md › ProjectCarouselState. */
describe('projetos no celular', () => {
  it('mostra um card por vez, com setas e contador "1 de 6"', async () => {
    setViewportWidth(390)
    render(<ProjectsScreen />)
    expect(cards()).toHaveLength(6)
    expect(inertState()).toEqual([false, true, true, true, true, true])
    expect(screen.getByTestId('carousel-counter')).toHaveTextContent('1 de 6')
    expect(screen.getByRole('button', { name: 'Projetos anteriores' })).toBeDisabled()

    await userEvent.click(screen.getByRole('button', { name: 'Próximos projetos' }))
    expect(screen.getByTestId('carousel-counter')).toHaveTextContent('2 de 6')
    expect(inertState()).toEqual([true, false, true, true, true, true])
  })

  it('a última página desabilita "Próximos projetos"', async () => {
    setViewportWidth(390)
    render(<ProjectsScreen />)
    const next = screen.getByRole('button', { name: 'Próximos projetos' })
    for (let i = 0; i < 5; i++) await userEvent.click(next)
    expect(screen.getByTestId('carousel-counter')).toHaveTextContent('6 de 6')
    expect(next).toBeDisabled()
  })

  it('trocar de faixa volta à primeira página', async () => {
    render(<ProjectsScreen />)
    await userEvent.click(screen.getByRole('button', { name: 'Próximos projetos' }))
    expect(screen.getByTestId('carousel-counter')).toHaveTextContent('4–6 de 6')
    act(() => setViewportWidth(390))
    expect(screen.getByTestId('carousel-counter')).toHaveTextContent('1 de 6')
  })
})
