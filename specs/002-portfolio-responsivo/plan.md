# Implementation Plan: Portfólio responsivo sem rolagem vertical por seção

**Branch**: `002-portfolio-responsivo` | **Date**: 2026-12-15 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/002-portfolio-responsivo/spec.md`

## Summary

Fazer cada seção caber inteira na tela, sem rolagem vertical, em desktop (1440×900), notebook
(1366×768) e celular (390×844), seguindo os frames do Figma. A abordagem é só de apresentação:
uma "moldura de seção" comum (título fixo no topo + área de conteúdo flexível que centraliza o
conteúdo e reserva o espaço da paginação), faixas de tamanho (celular: largura < 1024px; a
partir de 1024px, notebook com altura ≤ 800px e desktop com altura > 800px, spec FR-016) e
compactação por altura disponível, usando as alturas flexíveis (spec FR-003) com piso de fonte
de 12px no corpo e 11px em rótulos e tags (spec FR-004a). No celular, a página continua única com rolagem, e cada seção passa a
ter exatamente `100dvh − navbar` de altura (spec FR-021). Os componentes novos são o carrossel
de Experiência no celular (deslizar + pontinhos) e o modo "1 card por vez" do carrossel de
Projetos no celular. Nenhuma dependência nova.

## Technical Context

**Language/Version**: TypeScript ~7.0, React 19.3

**Primary Dependencies**: Vite 8, Tailwind CSS 4.3 (via `@tailwindcss/vite`); nenhuma nova

**Storage**: N/A (site estático)

**Testing**: Vitest 5 + Testing Library + jsdom (comportamento); verificação visual e de
ausência de rolagem com Playwright MCP nos tamanhos de referência (quickstart.md), já que jsdom
não calcula layout

**Target Platform**: navegadores modernos (Chrome, Edge, Firefox, Safari iOS/Android), 360–1920px

**Project Type**: web app estático (SPA de página única)

**Performance Goals**: troca de card/seção a 60 fps; nenhuma imagem nova

**Constraints**: zero rolagem vertical dentro das seções nos 3 tamanhos de referência; zero
rolagem horizontal de 360 a 1920px; WCAG 2.1 AA; `prefers-reduced-motion`

**Scale/Scope**: 7 seções, 6 experiências, 6 projetos, 6 grupos de habilidades; ~12 arquivos
de componente alterados, 1 componente novo

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Princípio | Situação | Observação |
|---|---|---|
| I. Spec antes de código | ✅ | Spec 002 aprovada; ela substitui requisitos da spec 001 (ver "Requisitos da spec 001 substituídos") |
| II. Fidelidade ao design e conteúdo | ✅ | Frames do Figma "Notebook" e "Celular" são a referência; nenhum texto novo. A spec 002 autoriza reduzir alturas (FR-003) e esconder o texto "Para ver todos os certificados…" no celular (FR-084) |
| III. Só link que funciona | ✅ | Nenhum link novo; esconder o CTA de certificados no celular não remove o link (o cartão continua clicável) |
| IV. Simplicidade | ✅ | Sem dependências; carrossel com `scroll-snap` nativo (research R3) |
| V. Responsividade | ✅ | Celular continua página única com rolagem vertical (opção B da clarificação); troca de modo em 1024px mantida e coberta por teste |
| VI. Acessibilidade | ✅ | Pontinhos são botões com rótulo e `aria-current`; carrossel funciona por teclado; corpo do texto nunca abaixo de 12px, rótulos e tags nunca abaixo de 11px (FR-004a, research R6) |
| VII. Desempenho | ✅ | Sem imagens ou bibliotecas novas |
| VIII. Segurança | ✅ | Nada de configuração ou segredo |
| IX. Verificabilidade | ✅ | Testes de comportamento + roteiro de medição de rolagem nos 3 tamanhos (quickstart.md) |
| X. Código legível | ✅ | Moldura de seção única reaproveitada; conteúdo continua em `src/content/` |

**Resultado**: passa, sem violações. Reavaliado após a Fase 1: continua passando.

### Requisitos da spec 001 substituídos pela spec 002

Para manter spec e código alinhados (Princípio I), a implementação MUST anotar na spec 001
que estes itens foram substituídos:

- FR-009 (título a 48px do topo e conteúdo sem centralização vertical) → spec 002 FR-010 a FR-014.
- FR-044 (celular: seis cards de projeto em lista, sem setas nem contador) → spec 002 FR-072.
- Grades de 1 coluna e samurai no canto da Home no celular (design.md › Celular) → spec 002
  FR-041, FR-061, FR-076.

## Project Structure

### Documentation (this feature)

```text
specs/002-portfolio-responsivo/
├── plan.md              # Este arquivo
├── research.md          # Fase 0
├── data-model.md        # Fase 1 (estados de UI)
├── quickstart.md        # Fase 1 (roteiro de verificação)
├── contracts/
│   └── layout.md        # Fase 1 (contrato de layout por tamanho)
├── checklists/
│   └── requirements.md
└── tasks.md             # Fase 2 (/speckit-tasks)
```

### Source Code (repository root)

```text
src/
├── index.css                         # tokens de layout (--navbar-height, --title-top, --pagination-space)
├── hooks/
│   └── useIsDesktop.ts               # mantém 1024px como troca de modo
├── components/
│   ├── layout/
│   │   ├── DesktopLayout.tsx         # seções sem overflow-y-auto
│   │   ├── MobileLayout.tsx          # seções com altura de 1 tela
│   │   ├── MobileMenu.tsx            # navbar celular (já é hambúrguer)
│   │   └── Navbar.tsx
│   ├── screens/
│   │   ├── screenStyles.ts           # moldura de seção: título fixo + área centralizada
│   │   ├── SectionFrame.tsx          # NOVO: moldura comum das seções 02–07
│   │   ├── HomeScreen.tsx            # sem samurai no celular; hero ~32px
│   │   ├── AboutScreen.tsx
│   │   ├── ExperienceScreen.tsx      # grade (≥1024) | carrossel com pontinhos (<1024)
│   │   ├── ProjectsScreen.tsx
│   │   ├── SkillsScreen.tsx          # 2 colunas no celular, tags menores
│   │   ├── EducationScreen.tsx       # blocos compactos no topo no celular
│   │   └── ContactScreen.tsx         # formulário primeiro no celular
│   ├── projects/
│   │   ├── ProjectCarousel.tsx       # celular: 1 card por vez, "1 de 6"
│   │   └── ProjectCard.tsx           # mídia com altura flexível
│   └── ui/
│       ├── SectionTitle.tsx          # 26px celular / 52px notebook e desktop
│       └── Tag.tsx                   # tamanho "sm"
tests/
├── layout/section-frame.test.tsx     # NOVO: título fora da área centralizada; ordem do Contato
├── experience/experience-carousel.test.tsx  # NOVO: pontinhos, deslize, teclado
├── projects/carousel.test.tsx        # atualizar "projetos no celular"
└── navigation/mobile-navigation.test.tsx
```

**Structure Decision**: projeto único existente (`src/`, `tests/`). A mudança fica na camada de
apresentação; `src/content/` só ganha rótulos de interface novos em `uiText.ts` (pontinhos de
Experiência), sem textos de conteúdo.

## Complexity Tracking

Sem violações a justificar.
