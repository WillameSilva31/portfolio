import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { send } from '@emailjs/browser'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ContactForm } from '../../src/components/contact/ContactForm'

/** contracts/contact-email.md › Comportamento do formulário (spec US4, FR-050 a FR-056). */

vi.mock('@emailjs/browser', () => ({ send: vi.fn() }))
const sendMock = vi.mocked(send)

const name = () => screen.getByLabelText('Nome')
const email = () => screen.getByLabelText('E-mail')
const message = () => screen.getByLabelText('Mensagem')
const submit = () => screen.getByRole('button', { name: /Enviar mensagem|Enviando…/ })

async function fill(values: { name?: string; email?: string; message?: string }) {
  if (values.name !== undefined) await userEvent.type(name(), values.name)
  if (values.email !== undefined) await userEvent.type(email(), values.email)
  if (values.message !== undefined) await userEvent.type(message(), values.message)
}

const valid = { name: '  Ana  ', email: 'ana@exemplo.com', message: 'Olá! Vaga 🚀' }

describe('formulário de contato', () => {
  const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {})

  beforeEach(() => {
    vi.stubEnv('VITE_EMAILJS_SERVICE_ID', 'service_teste')
    vi.stubEnv('VITE_EMAILJS_TEMPLATE_ID', 'template_teste')
    vi.stubEnv('VITE_EMAILJS_PUBLIC_KEY', 'chave_teste')
  })

  afterEach(() => {
    vi.unstubAllEnvs()
    expect(alertSpy).not.toHaveBeenCalled()
  })

  it('campos vazios não enviam, mostram "Preencha este campo." e focam o primeiro inválido', async () => {
    render(<ContactForm />)
    await fill({ name: '   ' })
    await userEvent.click(submit())
    expect(sendMock).not.toHaveBeenCalled()
    expect(screen.getAllByText('Preencha este campo.')).toHaveLength(3)
    expect(name()).toHaveAttribute('aria-invalid', 'true')
    expect(name()).toHaveFocus()
  })

  it('e-mail inválido não envia', async () => {
    render(<ContactForm />)
    await fill({ ...valid, email: 'ana@exemplo' })
    await userEvent.click(submit())
    expect(sendMock).not.toHaveBeenCalled()
    expect(screen.getByText('Digite um e-mail válido, como seu@email.com.')).toBeInTheDocument()
    expect(email()).toHaveAttribute('aria-invalid', 'true')
    expect(email()).toHaveFocus()
  })

  it('os campos têm limite de caracteres', () => {
    render(<ContactForm />)
    expect(name()).toHaveAttribute('maxLength', '100')
    expect(email()).toHaveAttribute('maxLength', '254')
    expect(message()).toHaveAttribute('maxLength', '5000')
  })

  it('envia { name, email, message } com trim, mostra "Enviando…" e ignora o segundo envio', async () => {
    let resolve!: (v: { status: number; text: string }) => void
    sendMock.mockReturnValue(new Promise((r) => (resolve = r)))
    render(<ContactForm />)
    await fill(valid)
    await userEvent.click(submit())

    expect(submit()).toBeDisabled()
    expect(submit()).toHaveTextContent('Enviando…')
    expect(screen.getByRole('form')).toHaveAttribute('aria-busy', 'true')

    await userEvent.click(submit())
    await userEvent.type(message(), '{Enter}')
    expect(sendMock).toHaveBeenCalledTimes(1)
    expect(sendMock).toHaveBeenCalledWith(
      'service_teste',
      'template_teste',
      { name: 'Ana', email: 'ana@exemplo.com', message: 'Olá! Vaga 🚀' },
      { publicKey: 'chave_teste' },
    )

    resolve({ status: 200, text: 'OK' })
    expect(await screen.findByRole('status')).toHaveTextContent('Mensagem enviada! Respondo em até dois dias úteis.')
    expect(name()).toHaveValue('')
    expect(email()).toHaveValue('')
    expect(message()).toHaveValue('')
  })

  it('erro mostra a mensagem em role="alert" e mantém o que foi digitado', async () => {
    sendMock.mockRejectedValue({ status: 0, text: 'network' })
    render(<ContactForm />)
    await fill(valid)
    await userEvent.click(submit())
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Não foi possível enviar agora. Tente de novo ou me escreva em willamesilvaop@gmail.com.',
    )
    expect(name()).toHaveValue(valid.name)
    expect(message()).toHaveValue(valid.message)
    await waitFor(() => expect(submit()).toBeEnabled())
  })

  it('sem configuração, mostra erro sem chamar o serviço', async () => {
    vi.stubEnv('VITE_EMAILJS_PUBLIC_KEY', '')
    render(<ContactForm />)
    await fill(valid)
    await userEvent.click(submit())
    expect(await screen.findByRole('alert')).toBeInTheDocument()
    expect(sendMock).not.toHaveBeenCalled()
  })

  it('campo isca preenchido mostra sucesso sem chamar o serviço', async () => {
    const { container } = render(<ContactForm />)
    await fill(valid)
    const honeypot = container.querySelector<HTMLInputElement>('input[name="company"]')!
    await userEvent.type(honeypot, 'spam')
    await userEvent.click(submit())
    expect(await screen.findByRole('status')).toHaveTextContent('Mensagem enviada!')
    expect(sendMock).not.toHaveBeenCalled()
  })
})
