import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { about } from '../../src/content/about'
import { contact } from '../../src/content/contact'
import { education } from '../../src/content/education'
import { experiences, experienceTitle } from '../../src/content/experience'
import { home } from '../../src/content/home'
import { projectLinkLabels, projects, projectsTitle } from '../../src/content/projects'
import { screens } from '../../src/content/screens'
import { site } from '../../src/content/site'
import { skills } from '../../src/content/skills'
import { uiText } from '../../src/content/uiText'

/**
 * Princípio II: todo texto exibido vem de referencias/conteudo.md.
 * Princípio III: só destinos conhecidos e públicos.
 */

const normalize = (s: string) => s.replace(/\s+/g, ' ').trim()
const source = normalize(readFileSync(resolve(process.cwd(), 'referencias/conteudo.md'), 'utf8'))

/** Campos que não são texto exibido (ids, destinos, arquivos). */
const NON_TEXT_KEYS = new Set(['id', 'kind', 'target', 'href', 'src', 'srcSet', 'resumeUrl', 'certificatesUrl', 'sourceRepoUrl', 'site', 'code'])

function collectTexts(value: unknown, out: string[] = [], key = ''): string[] {
  if (typeof value === 'string') {
    if (!NON_TEXT_KEYS.has(key)) out.push(value)
  } else if (Array.isArray(value)) {
    value.forEach((v) => collectTexts(v, out, key))
  } else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) collectTexts(v, out, k)
  }
  return out
}

const content = {
  screens,
  site,
  home,
  about,
  experienceTitle,
  experiences,
  projectsTitle,
  projectLinkLabels,
  projects,
  skills,
  education,
  contact,
  uiText,
}

describe('fidelidade do conteúdo (SC-001)', () => {
  const texts = collectTexts(content)

  it('encontra textos para verificar', () => {
    expect(texts.length).toBeGreaterThan(100)
  })

  it.each(texts.map((t) => [t]))('"%s" existe em referencias/conteudo.md', (text) => {
    // Remove a pontuação final usada nas listas do Markdown ("… Remoto.")
    expect(source).toContain(normalize(text).replace(/\.$/, ''))
  })
})

describe('destinos dos links (FR-030 a FR-035)', () => {
  const allowed = new Set([
    'https://drive.google.com/file/d/113o4rrbEw_uus8nwIb4vufei3Uo5yiZg/view?usp=sharing',
    'https://drive.google.com/drive/folders/1uCLxlQ3Y3JfNJSDtWRPXsOw4WggxJZGs?usp=drive_link',
    'https://tutelafc.com.br',
    'https://github.com/WillameSilva31/cardapio',
    'mailto:willamesilvaop@gmail.com',
    'https://wa.me/5598982221376',
    'https://linkedin.com/in/willamesilvadev',
    'https://github.com/WillameSilva31',
    'https://github.com/WillameSilva31/portfolio',
  ])

  const hrefs = [
    site.resumeUrl,
    site.certificatesUrl,
    ...(site.sourceRepoUrl ? [site.sourceRepoUrl] : []),
    ...contact.channels.map((c) => c.href),
    ...projects.flatMap((p) => [p.links.site, p.links.code]).filter((h): h is string => Boolean(h)),
  ]

  it.each(hrefs.map((h) => [h]))('%s está na lista permitida', (href) => {
    expect(allowed.has(href)).toBe(true)
  })

  it('só Tutela F.C tem site e só UAIfood tem código', () => {
    expect(projects.filter((p) => p.links.site).map((p) => p.title)).toEqual(['Tutela F.C'])
    expect(projects.filter((p) => p.links.code).map((p) => p.title)).toEqual(['UAIfood'])
  })

  it('o link do código deste portfólio aponta para o repositório informado pelo autor', () => {
    expect(site.sourceRepoUrl).toBe('https://github.com/WillameSilva31/portfolio')
  })
})
