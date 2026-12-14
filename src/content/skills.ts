import type { SkillsContent } from './types'

export const skills: SkillsContent = {
  title: 'Habilidades',
  groups: [
    {
      name: 'Front-end',
      skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind', 'shadcn/ui', 'HTML e CSS'],
    },
    {
      name: 'Back-end',
      skills: ['Python', 'FastAPI', 'Java', 'Spring Boot', 'Node.js', 'APIs REST'],
    },
    { name: 'Dados', skills: ['PostgreSQL', 'MySQL', 'SQLite', 'SQLAlchemy', 'ClickHouse'] },
    {
      name: 'IA aplicada',
      skills: ['OpenAI API', 'Agno', 'LLMs', 'RAG', 'Embeddings', 'Agentes de IA', 'OCR'],
    },
    { name: 'DevOps', skills: ['Docker', 'Git', 'GitLab CI/CD', 'Testes automatizados'] },
    {
      name: 'Arquitetura',
      skills: ['Clean Architecture', 'DDD', 'SOLID', 'Design Patterns', 'MVC e MVVM'],
    },
  ],
  howIWork: {
    title: 'Como trabalho',
    text: 'Entendo o problema antes de programar, converso sobre as decisões técnicas com o time e me organizo com autonomia. Já liderei interinamente a área de dados e desenvolvimento, apresentei projetos de inovação em eventos e ministrei workshop para jovens.',
  },
}
