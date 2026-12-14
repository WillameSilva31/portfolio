import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import App from '../../src/App'
import { ContactScreen } from '../../src/components/screens/ContactScreen'
import { education } from '../../src/content/education'
import { site } from '../../src/content/site'
import { setViewportWidth } from '../setup'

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

    const hint = screen.getByText(education.certificatesCta)
    expect(hint.closest('a')).toBeNull()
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
