import type { EducationContent } from './types'

export const education: EducationContent = {
  title: 'Formação e certificados',
  degrees: [
    {
      course: 'MBA em Segurança da Informação',
      institution: 'Descomplica Faculdade Digital',
      period: 'nov. 2026 — nov. 2027 · em andamento',
    },
    {
      course: 'Bacharelado em Ciência da Computação',
      institution: 'Anhanguera Educacional',
      period: '2022 — 2025 · média 9,89',
    },
  ],
  certificatesTitle: 'Certificados em destaque',
  certificates: [
    'Mentor no II Hackathon do Complexo Portuário do Itaqui · ICT Guará, 2026',
    'Mentor de Projeto · 3ª edição do Jovem Tech, 2026',
    'Inova Itaqui 2026 · Porto do Itaqui',
    'Trilhas Nouhau: priorização, relatórios e dashboards, gestão de projetos, comunicação em equipe',
    'Cursos técnicos: React, Angular, TypeScript, JavaScript, Java (básico e POO), C# avançado, Git e GitHub, HTML e CSS',
  ],
  certificatesCta: 'Para ver todos os certificados, basta clicar aqui ↑',
}
