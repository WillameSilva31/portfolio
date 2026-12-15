import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { contact } from '../../content/contact'
import { uiText } from '../../content/uiText'
import { sendContactMessage } from '../../services/sendContactMessage'
import {
  isSpam,
  LIMITS,
  validateContactMessage,
  type ContactFields,
  type FieldErrors,
  type FieldName,
} from '../../services/validateContactMessage'
import { buttonClass } from '../ui/buttonStyles'

/** data-model.md › FormStatus. */
type FormStatus = 'idle' | 'sending' | 'success' | 'error'

const empty: ContactFields = { name: '', email: '', message: '', company: '' }
const ORDER: FieldName[] = ['name', 'email', 'message']

const fieldClass =
  'w-full rounded-[6px] border border-field bg-white px-3 py-2 text-[14px] leading-[1.4] text-ink aria-[invalid=true]:border-blood lg:p-3 lg:text-[15px]'

type FieldProps = {
  id: FieldName
  label: string
  error?: string
  children: (props: { id: string; 'aria-invalid': boolean; 'aria-describedby'?: string }) => React.ReactNode
}

function Field({ id, label, error, children }: FieldProps) {
  const inputId = `contato-${id}`
  const errorId = `${inputId}-erro`
  return (
    <div className="flex flex-col gap-1 short:gap-0.5 lg:gap-1.5">
      <label htmlFor={inputId} className="text-[13px] leading-[1.4] font-bold lg:text-[15px]">
        {label}
      </label>
      {children({ id: inputId, 'aria-invalid': Boolean(error), 'aria-describedby': error ? errorId : undefined })}
      {error && (
        <p id={errorId} className="text-[14px] font-bold text-blood">
          {error}
        </p>
      )}
    </div>
  )
}

/** Formulário de contato (contracts/contact-email.md; design.md › Formulário). */
export function ContactForm() {
  const [fields, setFields] = useState<ContactFields>(empty)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<FormStatus>('idle')
  const sendingRef = useRef(false)
  const formRef = useRef<HTMLFormElement>(null)
  const { form } = contact

  const update = (key: keyof ContactFields) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((f) => ({ ...f, [key]: event.target.value }))
    if (key !== 'company') setErrors((e) => ({ ...e, [key]: undefined }))
    if (status === 'success') setStatus('idle')
  }

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (sendingRef.current) return

    const found = validateContactMessage(fields)
    setErrors(found)
    const firstInvalid = ORDER.find((k) => found[k])
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#contato-${firstInvalid}`)?.focus()
      return
    }

    if (isSpam(fields)) {
      setFields(empty)
      setStatus('success')
      return
    }

    sendingRef.current = true
    setStatus('sending')
    const result = await sendContactMessage(fields)
    sendingRef.current = false
    if (result.ok) {
      setFields(empty)
      setStatus('success')
    } else {
      setStatus('error')
    }
  }

  const sending = status === 'sending'

  return (
    <form
      ref={formRef}
      aria-label={form.submitLabel}
      aria-busy={sending}
      noValidate
      onSubmit={onSubmit}
      className="flex w-full max-w-[520px] flex-col gap-2.5 short:gap-1.5 rounded-2xl bg-form p-4 short:p-3 shadow-form lg:gap-[clamp(10px,2dvh,16px)] lg:p-[clamp(20px,3.6dvh,32px)]"
    >
      <Field id="name" label={form.nameLabel} error={errors.name}>
        {(a11y) => (
          <input
            {...a11y}
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={LIMITS.name}
            placeholder={form.namePlaceholder}
            value={fields.name}
            onChange={update('name')}
            className={`h-9 short:h-8 lg:h-[clamp(36px,5.6dvh,44px)] ${fieldClass}`}
          />
        )}
      </Field>
      <Field id="email" label={form.emailLabel} error={errors.email}>
        {(a11y) => (
          <input
            {...a11y}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            maxLength={LIMITS.email}
            placeholder={form.emailPlaceholder}
            value={fields.email}
            onChange={update('email')}
            className={`h-9 short:h-8 lg:h-[clamp(36px,5.6dvh,44px)] ${fieldClass}`}
          />
        )}
      </Field>
      <Field id="message" label={form.messageLabel} error={errors.message}>
        {(a11y) => (
          <textarea
            {...a11y}
            name="message"
            required
            maxLength={LIMITS.message}
            placeholder={form.messagePlaceholder}
            value={fields.message}
            onChange={update('message')}
            className={`h-16 short:h-12 resize-y lg:h-[clamp(64px,13dvh,120px)] ${fieldClass}`}
          />
        )}
      </Field>

      {/* Campo isca: invisível para pessoas, preenchido por robôs (data-model.md › ContactMessage.company). */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <input
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={fields.company}
          onChange={update('company')}
        />
      </div>

      <button type="submit" disabled={sending} className={buttonClass('primary', 'w-full')}>
        {sending ? uiText.sending : form.submitLabel}
      </button>

      <output className="block text-[15px] leading-[1.4] font-bold empty:hidden">
        {status === 'success' ? uiText.success : ''}
      </output>
      {status === 'error' && (
        <p role="alert" className="text-[15px] leading-[1.4] font-bold text-blood">
          {uiText.error}
        </p>
      )}
    </form>
  )
}
