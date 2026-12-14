import { uiText } from '../content/uiText'

/** data-model.md › ContactMessage. */
export type ContactFields = { name: string; email: string; message: string; company: string }
export type FieldName = 'name' | 'email' | 'message'
export type FieldErrors = Partial<Record<FieldName, string>>

export const LIMITS = { name: 100, email: 254, message: 5000 } as const

/** Um `@`, sem espaços, domínio com ponto (algo@dominio.tld). */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateContactMessage(fields: ContactFields): FieldErrors {
  const errors: FieldErrors = {}
  for (const key of ['name', 'email', 'message'] as const) {
    const value = fields[key].trim()
    if (!value) errors[key] = uiText.required
    else if (value.length > LIMITS[key]) errors[key] = uiText.required
  }
  if (!errors.email && !EMAIL.test(fields.email.trim())) errors.email = uiText.invalidEmail
  return errors
}

/** O campo isca (`company`) só é preenchido por robôs. */
export function isSpam(fields: ContactFields): boolean {
  return fields.company.trim() !== ''
}
