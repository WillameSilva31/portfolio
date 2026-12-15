import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../src/App'
import { ContactScreen } from '../../src/components/screens/ContactScreen'
import { education } from '../../src/content/education'
import { site } from '../../src/content/site'
import { EducationScreen } from '../../src/components/screens/EducationScreen'
import { setReducedMotion, setViewportWidth } from '../setup'

/** spec US2 / FR-030 a FR-036. Os links são os mesmos nos dois modos. */

const newTab = (name: RegExp | string, href: string) => {
  const link = screen.getByRole('link', { name })
  expect(link).toHaveAttribute('href', href)
  expect(link).toHaveAttribute('target', '_blank')
  expect(link).toHaveAttribute('rel', 'noopener noreferrer')
  expect(link).toHaveTextContent('(abre em nova aba)')
}

describe.each([
  ['computador', 1440],
  ['celular', 390],
])('links no modo %s', (_mode, width) => {
  it('currículo, certificados e canais de contato', () => {
    setViewportWidth(width)
    render(<App />)
    newTab(/Baixar currículo/, site.resumeUrl)
    newTab('Certificados em destaque (abre em nova aba)', site.certificatesUrl)
    newTab(/linkedin\.com\/in\/willamesilvadev/, 'https://linkedin.com/in/willamesilvadev')
    newTab(/github\.com\/WillameSilva31/, 'https://github.com/WillameSilva31')
    newTab(/\(98\) 98222-1376/, 'https://wa.me/5598982221376')

    const email = screen.getByRole('link', { name: /willamesilvaop@gmail\.com/ })
    expect(email).toHaveAttribute('href', 'mailto:willamesilvaop@gmail.com')
    expect(email).not.toHaveAttribute('target')
  })

  it('o cartão "Certificados em destaque" é o link; o texto abaixo é só indicação (FR-032)', () => {
    setViewportWidth(width)
    render(<App />)
    const card = screen.getByRole('link', { name: 'Certificados em destaque (abre em nova aba)' })
    for (const item of education.certificates) expect(card).toHaveTextContent(item)

    // No celular, o texto de indicação não aparece (spec 002 FR-084).
    const hint = screen.queryByText(education.certificatesCta)
    if (width >= 1024) expect(hint?.closest('a')).toBeNull()
    else expect(hint).toBeNull()
    expect(screen.queryByRole('link', { name: /Para ver todos os certificados/ })).toBeNull()

    for (const d of education.degrees) {
      expect(screen.getByRole('heading', { name: d.course }).closest('a')).toBeNull()
    }
  })

  it('só Tutela F.C e UAIfood têm botão de projeto', () => {
    setViewportWidth(width)
    render(<App />)
    const sites = screen.getAllByRole('link', { name: /Ver site/ })
    const codes = screen.getAllByRole('link', { name: /Código no GitHub/ })
    expect(sites).toHaveLength(1)
    expect(codes).toHaveLength(1)
    newTab(/Ver site/, 'https://tutelafc.com.br')
    newTab(/Código no GitHub/, 'https://github.com/WillameSilva31/cardapio')
  })

  it('"Código deste portfólio" abre o repositório em nova aba', () => {
    setViewportWidth(width)
    render(<App />)
    newTab(/Código deste portfólio/, 'https://github.com/WillameSilva31/portfolio')
  })
})

describe('"Código deste portfólio" sem repositório', () => {
  const original = site.sourceRepoUrl
  afterEach(() => {
    site.sourceRepoUrl = original
  })

  it('fica oculto quando sourceRepoUrl é null', () => {
    site.sourceRepoUrl = null
    render(<ContactScreen />)
    expect(screen.queryByRole('link', { name: /Código deste portfólio/ })).toBeNull()
  })
})

describe('cartão "Certificados em destaque": espera de 1 s antes de abrir (FR-032, SC-011)', () => {
  const cardName = 'Certificados em destaque (abre em nova aba)'
  let open: ReturnType<typeof vi.spyOn>

  beforeEach(() => {
    vi.useFakeTimers()
    open = vi.spyOn(window, 'open').mockReturnValue(null)
  })
  afterEach(() => {
    vi.useRealTimers()
    open.mockRestore()
  })

  it('abre a pasta em nova aba só 1 segundo depois do clique', () => {
    render(<EducationScreen />)
    const card = screen.getByRole('link', { name: cardName })
    expect(fireEvent.click(card)).toBe(false) // a navegação imediata é cancelada
    vi.advanceTimersByTime(999)
    expect(open).not.toHaveBeenCalled()
    vi.advanceTimersByTime(1)
    expect(open).toHaveBeenCalledTimes(1)
    expect(open).toHaveBeenCalledWith(site.certificatesUrl, '_blank', 'noopener,noreferrer')
  })

  it('cliques repetidos durante a espera abrem uma única aba', () => {
    render(<EducationScreen />)
    const card = screen.getByRole('link', { name: cardName })
    fireEvent.click(card)
    vi.advanceTimersByTime(400)
    fireEvent.click(card)
    fireEvent.click(card)
    vi.advanceTimersByTime(2000)
    expect(open).toHaveBeenCalledTimes(1)
  })

  it('Enter também afunda o cartão e abre depois de 1 segundo', () => {
    render(<EducationScreen />)
    const card = screen.getByRole('link', { name: cardName })
    fireEvent.click(card, { detail: 0 }) // clique gerado pelo teclado
    expect(card).toHaveAttribute('data-pressed')
    act(() => vi.advanceTimersByTime(1000))
    expect(card).not.toHaveAttribute('data-pressed')
    expect(open).toHaveBeenCalledTimes(1)
  })

  it('com "reduzir movimento" abre na hora, sem espera', () => {
    setReducedMotion(true)
    render(<EducationScreen />)
    const card = screen.getByRole('link', { name: cardName })
    expect(fireEvent.click(card)).toBe(true) // o link segue o comportamento normal
    vi.advanceTimersByTime(2000)
    expect(open).not.toHaveBeenCalled()
  })

  it('Ctrl+clique e botão do meio seguem o navegador, sem espera', () => {
    render(<EducationScreen />)
    const card = screen.getByRole('link', { name: cardName })
    expect(fireEvent.click(card, { ctrlKey: true })).toBe(true)
    expect(fireEvent.click(card, { metaKey: true })).toBe(true)
    expect(fireEvent.click(card, { shiftKey: true })).toBe(true)
    expect(fireEvent.click(card, { button: 1 })).toBe(true)
    vi.advanceTimersByTime(2000)
    expect(open).not.toHaveBeenCalled()
  })
})
