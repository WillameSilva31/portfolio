# Tasks: Portfólio responsivo sem rolagem vertical por seção

**Input**: Design documents from `specs/002-portfolio-responsivo/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/layout.md, quickstart.md

**Tests**: incluídos, porque o plano define os arquivos de teste (`tests/layout`, `tests/experience`,
`tests/projects`, `tests/navigation`). A ausência de rolagem é verificada em navegador real pelo
quickstart.md, já que jsdom não calcula layout.

**Organization**: tarefas agrupadas por história de usuário; um commit por tarefa (Princípio X).

## Format: `[ID] [P?] [Story] Description`

- **[P]**: pode rodar em paralelo (arquivos diferentes, sem dependência pendente)
- **[Story]**: história de usuário da spec (US1–US4)

---

## Phase 1: Setup

- [X] T001 Confirmar que a branch `002-portfolio-responsivo` foi criada a partir da develop atualizada e rodar `npm install`, `npm run lint` e `npm test` como linha de base (package.json)
- [X] T002 Anotar em `specs/001-*/spec.md` que FR-009, FR-044 e as grades de 1 coluna e o samurai da Home no celular foram substituídos pela spec 002 (plan.md › "Requisitos da spec 001 substituídos")

---

## Phase 2: Foundational (bloqueia todas as histórias)

- [X] T003 Adicionar tokens de layout `--navbar-height`, `--title-top`, `--title-inline`, `--title-size`, `--pagination-space` em src/index.css, com valores por faixa: celular (`max-width: 1023px`), notebook (`min-width: 1024px and max-height: 800px`) e desktop (`min-width: 1024px and min-height: 801px`) segundo `data-model.md` › LayoutTier e contracts/layout.md (spec FR-010, FR-011, FR-012, FR-016)
- [X] T004 Adicionar em src/index.css a compactação `(max-height: 700px)` que reduz espaçamentos e alturas de mídia, sem nunca deixar o corpo do texto abaixo de 12px nem rótulos e tags abaixo de 11px (spec FR-003, FR-004a; research R6)
- [X] T005 Ajustar src/components/ui/SectionTitle.tsx para usar os tokens de título (26px celular, 52px notebook e desktop) e expor `data-screen-title`
- [X] T006 Criar src/components/screens/SectionFrame.tsx: grade `auto` + `minmax(0,1fr)`, título fora da área centralizada, área de conteúdo com `flex` centralizado e `padding-bottom: var(--pagination-space)`, prop `align="top"` para a exceção da Formação no celular (research R2, contracts/layout.md)
- [X] T007 Atualizar src/components/screens/screenStyles.ts para delegar à moldura e remover estilos de título duplicados
- [X] T008 Trocar `overflow-y-auto` por `overflow: clip` nas seções de src/components/layout/DesktopLayout.tsx (spec FR-001)
- [X] T009 [P] Escrever tests/layout/section-frame.test.tsx: título fora da área centralizada, `data-screen-title` presente nas seções 02–07, `align="top"` aplicado

**Checkpoint**: moldura pronta; as histórias podem começar.

---

## Phase 3: User Story 1 - Notebook sem rolar (Priority: P1) 🎯 MVP

**Goal**: em 1366×768, as 7 seções cabem sem rolagem, com o título em 120px / 24px / 52px.

**Independent Test**: quickstart.md cenários 1 e 2 em 1366×768.

- [X] T010 [P] [US1] Migrar src/components/screens/AboutScreen.tsx para SectionFrame, com foto à esquerda e texto à direita centralizados e foto de altura flexível (FR-050)
- [X] T011 [P] [US1] Migrar src/components/screens/ExperienceScreen.tsx para SectionFrame, com grade de 3 colunas centralizada e cards de altura flexível (FR-060)
- [X] T012 [P] [US1] Migrar src/components/screens/ProjectsScreen.tsx para SectionFrame (FR-071)
- [X] T013 [P] [US1] Trocar a mídia fixa de 210px por `clamp(120px, 22vh, 210px)` e reduzir o espaçamento interno pela altura em src/components/projects/ProjectCard.tsx (research R4)
- [X] T014 [P] [US1] Migrar src/components/screens/SkillsScreen.tsx para SectionFrame, com 3 colunas centralizadas (FR-075)
- [X] T015 [P] [US1] Migrar src/components/screens/EducationScreen.tsx para SectionFrame, mantendo as 2 colunas (FR-080)
- [X] T016 [P] [US1] Migrar src/components/screens/ContactScreen.tsx para SectionFrame, mantendo texto à esquerda e formulário à direita, com campos de altura flexível (FR-090)
- [X] T017 [US1] Verificar com Playwright em 1366×768 e 1366×650 os cenários 1, 2, 4 e 6 do quickstart.md, comparar as 7 seções com os frames do Figma "Notebook · 1366×768" (FR-100, SC-006) e registrar o resultado em specs/002-portfolio-responsivo/quickstart.md

---

## Phase 4: User Story 2 - Celular sem rolar dentro da seção (Priority: P1)

**Goal**: em 390×844, cada seção ocupa uma altura de tela e cabe sem rolagem interna, nos layouts de celular.

**Independent Test**: quickstart.md cenários 1, 2 e 3 em 390×844.

- [X] T018 [US2] Dar a cada `<section>` de src/components/layout/MobileLayout.tsx `height: calc(100dvh - var(--navbar-height))`, `overflow: clip` e `scroll-mt` igual à navbar (FR-021, FR-022; research R5)
- [X] T019 [P] [US2] Confirmar em src/components/layout/MobileMenu.tsx e src/components/layout/Navbar.tsx a marca à esquerda e o hambúrguer à direita, sem links na barra (FR-031)
- [X] T020 [P] [US2] Em src/components/screens/HomeScreen.tsx, no celular, deixar o hero com cerca de 32px e esconder o samurai do canto (FR-041)
- [X] T021 [P] [US2] Em src/components/screens/AboutScreen.tsx, no celular, colocar a foto de cerca de 150px centralizada abaixo do título e o texto embaixo (FR-051)
- [X] T022 [P] [US2] Rotular os pontinhos sem texto novo (Princípio II): grupo com o título da seção e cada pontinho com "cargo, empresa" de src/content/experience.ts (em vez de um modelo novo em src/content/uiText.ts)
- [X] T023 [US2] Criar src/components/screens/ExperienceCarousel.tsx com trilho `scroll-snap-type: x mandatory`, card ativo por IntersectionObserver e pontinhos `<button>` com `aria-current` (ativo `--color-blood`, demais cinza claro, alvo de 24×24px) e rolagem instantânea com movimento reduzido, seguindo `data-model.md` › ExperienceCarouselState.activeIndex e ExperienceCarouselState.total (FR-061 a FR-063; research R3)
- [X] T024 [US2] Em src/components/screens/ExperienceScreen.tsx, usar o ExperienceCarousel abaixo de 1024px e a grade a partir de 1024px
- [X] T025 [P] [US2] Escrever tests/experience/experience-carousel.test.tsx: 6 pontinhos, `aria-current` no ativo, tocar no pontinho muda o ativo, teclado e movimento reduzido
- [X] T026 [US2] Parametrizar src/components/projects/ProjectCarousel.tsx com `perPage` 1 no celular e 3 a partir de 1024px, contador "N de 6" com `perPage = 1` e página zerada ao trocar de faixa, seguindo `data-model.md` › ProjectCarouselState.perPage, ProjectCarouselState.page e ProjectCarouselState.counter (FR-070, FR-072)
- [X] T027 [P] [US2] Atualizar o caso "projetos no celular" em tests/projects/carousel.test.tsx para 1 card por vez com setas e contador "1 de 6"
- [X] T028 [P] [US2] Em src/components/screens/SkillsScreen.tsx e src/components/ui/Tag.tsx, no celular, usar 2 colunas, tamanho de tag "sm" (≥ 11px) e "Como trabalho" centralizado abaixo (FR-076, FR-004a)
- [X] T029 [P] [US2] Em src/components/screens/EducationScreen.tsx, no celular, empilhar MBA, Bacharelado e Certificados com 24px fixos entre eles, `align="top"`, o bloco de certificados com a altura do conteúdo e sem o texto "Para ver todos os certificados…", mantendo o cartão clicável (FR-081 a FR-084)
- [X] T030 [P] [US2] Em src/components/screens/ContactScreen.tsx, no celular, colocar o formulário primeiro e depois o texto, os contatos diretos e o rodapé, com fontes e espaçamentos compactos (FR-091)
- [X] T031 [P] [US2] Estender tests/layout/section-frame.test.tsx com a ordem do Contato no celular e a ausência do CTA de certificados
- [X] T032 [P] [US2] Atualizar tests/navigation/mobile-navigation.test.tsx para as seções com altura de uma tela e o menu hambúrguer
- [X] T033 [US2] Verificar com Playwright em 390×844 e 360×640 os cenários 1, 2, 3, 4 e 6 do quickstart.md, comparar as 7 seções com os frames do Figma "Celular · 390×844" (FR-100, SC-006) e registrar o resultado

---

## Phase 5: User Story 3 - Desktop fiel ao v2 (Priority: P2)

**Goal**: em 1440×900 nada rola nem é cortado, e a Home não tem bambu.

**Independent Test**: quickstart.md cenários 1 e 4 em 1440×900.

- [X] T034 [P] [US3] Confirmar em src/components/screens/HomeScreen.tsx e src/index.css que nenhuma imagem de bambu é usada em nenhum tamanho (FR-040; research R7)
- [X] T035 [US3] Verificar com Playwright em 1440×900 os cenários 1, 2 e 4 do quickstart.md, comparar com os frames v2 do Figma e registrar o resultado

---

## Phase 6: User Story 4 - Telas intermediárias (Priority: P3)

**Goal**: nenhuma rolagem dentro das seções nem rolagem horizontal entre 360px e 1920px.

**Independent Test**: quickstart.md cenário 5.

- [X] T036 [US4] Verificar com Playwright o cenário 5 (360×640, 414×896, 768×1024, 1024×768, 1280×720 e 1920×1080), conferindo a faixa do título pelo FR-016, corrigir em src/index.css os ajustes que faltarem e registrar o resultado

---

## Phase 7: Polish & Cross-Cutting

- [X] T037 [P] Conferir teclado, foco visível e `prefers-reduced-motion` nos carrosséis e no menu (Princípio VI)
- [X] T038 [P] Testar botões, links e formulário afetados (cartão de certificados, setas, pontinhos, envio do Contato) e registrar o resultado (Princípio IX)
- [X] T039 Rodar `npm run lint`, `npm test` e `npm run build` sem erros

---

## Dependencies & Execution Order

- Setup (T001–T002) → Foundational (T003–T009) → histórias.
- US1 e US2 dependem só da Phase 2; US2 reaproveita os arquivos de tela de US1 (T021, T024, T028–T030 editam os mesmos arquivos que T010–T016), então faça US1 antes de US2 no mesmo arquivo.
- T023 → T024; T022 → T023.
- US3 e US4 são verificações e vêm depois de US1 e US2.
- Polish por último.

## Parallel Example: User Story 1

```text
T010 AboutScreen  |  T011 ExperienceScreen  |  T012 ProjectsScreen  |  T013 ProjectCard
T014 SkillsScreen |  T015 EducationScreen   |  T016 ContactScreen
```

## Parallel Example: User Story 2

```text
T019 navbar | T020 Home | T021 Sobre | T022 uiText | T028 Habilidades | T029 Formação | T030 Contato
depois: T023 → T024, T026, e os testes T025, T027, T031, T032
```

## Implementation Strategy

1. **MVP**: Phases 1–3 (notebook sem rolagem), validadas pelo quickstart em 1366×768.
2. Phase 4 (celular), validada em 390×844.
3. Phases 5 e 6 (verificação de desktop e de tamanhos intermediários).
4. Polish e portão de conclusão da constituição.
