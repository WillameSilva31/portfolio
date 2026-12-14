import pouso480 from '../assets/projects/pouso-480.webp'
import pouso960 from '../assets/projects/pouso-960.webp'
import uaifood480 from '../assets/projects/uaifood-480.webp'
import uaifood960 from '../assets/projects/uaifood-960.webp'
import writeim480 from '../assets/projects/writeim-480.webp'
import writeim960 from '../assets/projects/writeim-960.webp'
import type { Project } from './types'

export const projectsTitle = 'Projetos'

export const projectLinkLabels = { site: 'Ver site', code: 'Código no GitHub' } as const

const internalLabel = 'Projeto interno · Porto do Itaqui'

export const projects: Project[] = [
  {
    id: 'ia-documentos-juridicos',
    origin: 'Porto do Itaqui · 2026',
    title: 'IA para análise de documentos jurídicos',
    description:
      'Agentes de IA que analisam contratos extensos sem perder contexto nem precisão, para reduzir a demora nas análises processuais do Porto.',
    tags: ['React', 'FastAPI', 'Agno', 'LLMs', 'RAG'],
    media: { kind: 'label', text: internalLabel },
    links: {},
  },
  {
    id: 'gestao-contratos',
    origin: 'Porto do Itaqui · 2026',
    title: 'Gestão do ciclo de vida de contratos',
    description:
      'Modernização de um sistema legado: modelagem dos módulos e da lógica de domínio, alertas automáticos, dashboards executivos e relatórios.',
    tags: ['Back-end', 'Modelagem de domínio', 'Dashboards'],
    media: { kind: 'label', text: internalLabel },
    links: {},
  },
  {
    id: 'pouso-obras-sociais',
    origin: 'Estágio · 2025',
    title: 'Pouso Obras Sociais',
    description:
      'Sistema web que integra estoque, farmácia, relatórios internos e páginas públicas para apoiar pessoas em situação de vulnerabilidade.',
    tags: ['React', 'Node.js', 'Express', 'MySQL'],
    media: {
      kind: 'image',
      src: pouso480,
      srcSet: `${pouso480} 480w, ${pouso960} 960w`,
      alt: 'Tela do sistema Pouso Obras Sociais',
      width: 960,
      height: 611,
    },
    links: {},
  },
  {
    id: 'tutela-fc',
    origin: 'Freelance · 2025',
    title: 'Tutela F.C',
    description:
      'Site responsivo de um time de futsal formado por advogadas, alinhado à identidade visual do clube.',
    tags: ['React', 'Styled-components'],
    media: { kind: 'label', text: 'Tutela F.C' },
    links: { site: 'https://tutelafc.com.br' },
  },
  {
    id: 'uaifood',
    origin: 'Projeto pessoal · 2024',
    title: 'UAIfood',
    description:
      'Cardápio online em que cozinheiros cadastrados adicionam pratos, com autenticação por nível de usuário e deploy em Docker.',
    tags: ['React', 'Spring Boot', 'PostgreSQL', 'Docker'],
    media: {
      kind: 'image',
      src: uaifood480,
      srcSet: `${uaifood480} 480w, ${uaifood960} 960w`,
      alt: 'Tela do cardápio online UAIfood',
      width: 960,
      height: 611,
    },
    links: { code: 'https://github.com/WillameSilva31/cardapio' },
  },
  {
    id: 'writeim',
    origin: 'Projeto pessoal',
    title: 'WriteIm',
    description:
      'Rede para registrar pensamentos, focada em autenticação segura com JWT em cookies httpOnly e gestão de sessão.',
    tags: ['React', 'Spring Boot', 'Java', 'JWT'],
    media: {
      kind: 'image',
      src: writeim480,
      srcSet: `${writeim480} 480w, ${writeim960} 960w`,
      alt: 'Tela da rede WriteIm',
      width: 960,
      height: 672,
    },
    links: {},
  },
]
