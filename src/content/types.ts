/**
 * Tipos do conteúdo do portfólio.
 * Definição canônica: specs/001-portfolio-v2/data-model.md
 * Textos: referencias/conteudo.md (nunca inventar texto nos componentes).
 */

export type ScreenId =
  | 'home'
  | 'sobre'
  | 'experiencia'
  | 'projetos'
  | 'habilidades'
  | 'formacao'
  | 'contato'

export interface Screen {
  /** Também é o hash (`#id`) e o `id` da seção. */
  id: ScreenId
  /** Ordem fixa, de 1 a 7. */
  number: number
  /** Rótulo da paginação. */
  label: string
  /** Rótulo do item no menu; `null` na Home (a marca leva à Home). */
  menuLabel: string | null
}

export interface SiteInfo {
  ownerName: string
  resumeUrl: string
  certificatesUrl: string
  /** `null` oculta o link "Código deste portfólio" (spec FR-033). */
  sourceRepoUrl: string | null
  sourceRepoLabel: string
  footer: string
}

export interface HomeContent {
  tagline: string
  title: string
  subtitle: string
  primaryCta: { label: string; target: ScreenId }
  secondaryCta: { label: string }
}

export interface ImageAsset {
  src: string
  srcSet?: string
  alt: string
  width: number
  height: number
}

export interface AboutContent {
  title: string
  paragraphs: [string, string]
  photo: ImageAsset
}

export interface Experience {
  period: string
  role: string
  company: string
  description: string
  tags: string[]
}

export type ProjectMedia =
  | ({ kind: 'image' } & ImageAsset)
  | { kind: 'label'; text: string }

export interface ProjectLinks {
  site?: string
  code?: string
}

export interface Project {
  id: string
  origin: string
  title: string
  description: string
  tags: string[]
  media: ProjectMedia
  /** Só preenchido quando o destino é público e funciona (Princípio III). */
  links: ProjectLinks
}

export interface SkillGroup {
  name: string
  skills: string[]
}

export interface SkillsContent {
  title: string
  groups: SkillGroup[]
  howIWork: { title: string; text: string }
}

export interface Education {
  course: string
  institution: string
  period: string
}

export interface EducationContent {
  title: string
  degrees: Education[]
  certificatesTitle: string
  certificates: string[]
  certificatesCta: string
}

export type ContactChannelKind = 'email' | 'whatsapp' | 'linkedin' | 'github'

export interface ContactChannel {
  kind: ContactChannelKind
  label: string
  display: string
  href: string
  newTab: boolean
}

export interface ContactContent {
  title: string
  intro: string
  channels: ContactChannel[]
  form: {
    nameLabel: string
    namePlaceholder: string
    emailLabel: string
    emailPlaceholder: string
    messageLabel: string
    messagePlaceholder: string
    submitLabel: string
  }
}

export interface UiText {
  required: string
  invalidEmail: string
  sending: string
  success: string
  error: string
  openMenu: string
  closeMenu: string
  previousScreen: string
  nextScreen: string
  previousProjects: string
  nextProjects: string
  newTab: string
}
