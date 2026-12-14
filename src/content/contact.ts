import type { ContactContent } from './types'

export const contact: ContactContent = {
  title: 'Vamos conversar?',
  intro:
    'Estou aberto a oportunidades como desenvolvedor Full Stack, especialmente em projetos com IA aplicada. Respondo em até dois dias úteis.',
  channels: [
    {
      kind: 'email',
      label: 'E-mail',
      display: 'willamesilvaop@gmail.com',
      href: 'mailto:willamesilvaop@gmail.com',
      newTab: false,
    },
    {
      kind: 'whatsapp',
      label: 'WhatsApp',
      display: '(98) 98222-1376',
      href: 'https://wa.me/5598982221376',
      newTab: true,
    },
    {
      kind: 'linkedin',
      label: 'LinkedIn',
      display: 'linkedin.com/in/willamesilvadev',
      href: 'https://linkedin.com/in/willamesilvadev',
      newTab: true,
    },
    {
      kind: 'github',
      label: 'GitHub',
      display: 'github.com/WillameSilva31',
      href: 'https://github.com/WillameSilva31',
      newTab: true,
    },
  ],
  form: {
    nameLabel: 'Nome',
    namePlaceholder: 'Como posso te chamar?',
    emailLabel: 'E-mail',
    emailPlaceholder: 'seu@email.com',
    messageLabel: 'Mensagem',
    messagePlaceholder: 'Conte sobre a vaga ou o projeto',
    submitLabel: 'Enviar mensagem',
  },
}
