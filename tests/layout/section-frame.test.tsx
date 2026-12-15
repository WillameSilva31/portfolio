import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import App from '../../src/App'
import { ContactScreen } from '../../src/components/screens/ContactScreen'
import { EducationScreen } from '../../src/components/screens/EducationScreen'
import { contact } from '../../src/content/contact'
import { education } from '../../src/content/education'
import { setViewportWidth } from '../setup'

/** spec 002 FR-010 a FR-014, FR-082, FR-084, FR-091; contracts/layout.md. */

const sections = ['sobre', 'experiencia', 'projetos', 'habilidades', 'formacao', 'contato']

describe.each([
  ['computador', 1440],
  ['celular', 390],
])('moldura das seções no modo %s', (_mode, width) => {
  it('o título fica fora da área de conteúdo centralizada, nas seções Sobre a Contato', () => {
    setViewportWidth(width)
    render(<App />)
    for (const id of sections) {
      const section = document.getElementById(id)!
      const title = section.querySelector('[data-screen-title]')!
      const area = section.querySelector('[data-content-area]')!
      expect(title.closest('[data-title-area]')).not.toBeNull()
      expect(area.contains(title)).toBe(false)
    }
  })
})

describe('alinhamento da área de conteúdo', () => {
  it('Formação fica no topo só no celular (FR-082)', () => {
    setViewportWidth(390)
    const { container, unmount } = render(<EducationScreen />)
    expect(container.querySelector('[data-content-area]')).toHaveAttribute('data-align', 'top')
    unmount()

    setViewportWidth(1440)
    const desktop = render(<EducationScreen />)
    expect(desktop.container.querySelector('[data-content-area]')).toHaveAttribute('data-align', 'center')
  })

  it('no celular, Formação não mostra "Para ver todos os certificados…" (FR-084)', () => {
    setViewportWidth(390)
    render(<EducationScreen />)
    expect(screen.queryByText(education.certificatesCta)).toBeNull()
    expect(screen.getByRole('link', { name: /Certificados em destaque/ })).toBeInTheDocument()
  })
})

describe('Contato no celular (FR-091)', () => {
  it('o formulário vem antes do texto, dos contatos e do rodapé', () => {
    setViewportWidth(390)
    render(<ContactScreen channels={<ul data-testid="channels" />} form={<form aria-label="form" />} />)
    const box = screen.getByTestId('contact-mobile')
    const order = Array.from(box.children).map((el) => el.tagName.toLowerCase())
    expect(order).toEqual(['form', 'p', 'ul', 'footer'])
    expect(within(box).getByText(contact.intro)).toBeInTheDocument()
  })

  it('no computador, o texto fica antes do formulário', () => {
    render(<ContactScreen channels={<ul data-testid="channels" />} form={<form aria-label="form" />} />)
    const intro = screen.getByText(contact.intro)
    const form = screen.getByRole('form', { name: 'form' })
    expect(intro.compareDocumentPosition(form) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })
})
