import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ExperienceScreen } from '../../src/components/screens/ExperienceScreen'
import { experiences } from '../../src/content/experience'
import { setReducedMotion, setViewportWidth } from '../setup'

/** spec 002 FR-060 a FR-063; data-model.md › ExperienceCarouselState. */

const dots = () => screen.getAllByRole('button')
const activeIndex = () => dots().findIndex((d) => d.getAttribute('aria-current') === 'true')

describe('Experiência no celular', () => {
  it('mostra um carrossel com um pontinho por experiência, o primeiro ativo', () => {
    setViewportWidth(390)
    render(<ExperienceScreen />)
    const track = screen.getByTestId('experience-track')
    expect(within(track).getAllByRole('article')).toHaveLength(experiences.length)
    expect(dots()).toHaveLength(experiences.length)
    expect(activeIndex()).toBe(0)
  })

  it('os pontinhos têm o cargo e a empresa como rótulo', () => {
    setViewportWidth(390)
    render(<ExperienceScreen />)
    const [first] = experiences
    expect(screen.getByRole('button', { name: `${first.role}, ${first.company}` })).toBeInTheDocument()
  })

  it('tocar num pontinho ativa a experiência e rola o trilho até ela', async () => {
    setViewportWidth(390)
    render(<ExperienceScreen />)
    const track = screen.getByTestId('experience-track')
    const scrollTo = vi.fn()
    track.scrollTo = scrollTo as unknown as typeof track.scrollTo

    await userEvent.click(dots()[3])
    expect(activeIndex()).toBe(3)
    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ behavior: 'smooth' }))
  })

  it('funciona pelo teclado', async () => {
    setViewportWidth(390)
    render(<ExperienceScreen />)
    dots()[5].focus()
    await userEvent.keyboard('{Enter}')
    expect(activeIndex()).toBe(5)
  })

  it('com "reduzir movimento", a troca é instantânea', async () => {
    setViewportWidth(390)
    setReducedMotion(true)
    render(<ExperienceScreen />)
    const track = screen.getByTestId('experience-track')
    const scrollTo = vi.fn()
    track.scrollTo = scrollTo as unknown as typeof track.scrollTo
    await userEvent.click(dots()[1])
    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ behavior: 'auto' }))
  })
})

describe('Experiência no computador', () => {
  it('mostra a grade com todas as experiências, sem pontinhos', () => {
    render(<ExperienceScreen />)
    expect(screen.queryByTestId('experience-track')).toBeNull()
    expect(screen.getAllByRole('article')).toHaveLength(experiences.length)
    expect(screen.queryAllByRole('button')).toHaveLength(0)
  })
})
