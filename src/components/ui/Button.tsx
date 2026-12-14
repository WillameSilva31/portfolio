import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { buttonClass, type ButtonVariant } from './buttonStyles'
import { ExternalLink } from './ExternalLink'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  children: ReactNode
}

export function Button({ variant = 'primary', className = '', type = 'button', ...rest }: ButtonProps) {
  return <button type={type} className={buttonClass(variant, className)} {...rest} />
}

type LinkButtonProps = {
  href: string
  variant?: ButtonVariant
  className?: string
  children: ReactNode
}

/** Link externo com aparência de botão (ex.: "Baixar currículo"). */
export function ExternalLinkButton({ href, variant = 'secondary', className = '', children }: LinkButtonProps) {
  return (
    <ExternalLink href={href} className={buttonClass(variant, className)}>
      {children}
    </ExternalLink>
  )
}
