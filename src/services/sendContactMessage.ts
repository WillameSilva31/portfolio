import { send } from '@emailjs/browser'

/** contracts/contact-email.md › Interface do serviço. */
export type ContactPayload = { name: string; email: string; message: string }
export type SendResult = { ok: true } | { ok: false; reason: 'config' | 'network' | 'rejected' }

const TIMEOUT_MS = 15_000

function timeout(): Promise<never> {
  return new Promise((_, reject) => setTimeout(() => reject({ status: 0, text: 'timeout' }), TIMEOUT_MS))
}

/** Envia a mensagem pelo EmailJS. Nunca lança exceção. */
export async function sendContactMessage(payload: ContactPayload): Promise<SendResult> {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
  if (!serviceId || !templateId || !publicKey) return { ok: false, reason: 'config' }

  const params = {
    name: payload.name.trim(),
    email: payload.email.trim(),
    message: payload.message.trim(),
  }

  try {
    const response = await Promise.race([send(serviceId, templateId, params, { publicKey }), timeout()])
    return response.status === 200 ? { ok: true } : { ok: false, reason: 'rejected' }
  } catch (error) {
    const status = (error as { status?: unknown } | null)?.status
    return { ok: false, reason: typeof status === 'number' && status > 0 ? 'rejected' : 'network' }
  }
}
