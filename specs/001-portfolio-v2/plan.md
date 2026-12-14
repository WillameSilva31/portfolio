# Implementation Plan: Portfólio Pessoal v2

**Branch**: `001-portfolio-v2` | **Date**: 2026-12-14 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/001-portfolio-v2/spec.md`; design em
[`referencias/design.md`](../../referencias/design.md); textos em
[`referencias/conteudo.md`](../../referencias/conteudo.md).

## Summary

Site estático de página única com as sete telas do portfólio. No computador (≥ 1024px) as
telas ficam num trilho horizontal, trocadas pelo menu, pela paginação, pelas setas do
teclado e pelo histórico do navegador (`#home` … `#contato`). No celular (< 1024px) as seções
ficam empilhadas, com rolagem vertical e menu recolhível. Conteúdo em arquivos TypeScript
tipados; carrossel de projetos próprio (3 por vez, subgrid para alinhar); formulário enviado
pelo EmailJS direto do navegador; animação do samurai adaptada de
`referencias/intro/samurai-intro.js`, só no computador, a cada carregamento da Home. Build com Vite,
deploy na Netlify. Detalhes e alternativas em [research.md](./research.md).

## Technical Context

**Language/Version**: TypeScript 7 (`strict`; versão trazida pelo template atual do Vite), React 19, Node.js 22 LTS para build

**Primary Dependencies**: Vite 8 (`@vitejs/plugin-react`; o template atual do Vite traz o oxlint no lugar do ESLint, e o Vitest é o 5), Tailwind CSS 4
(`@tailwindcss/vite`), `@emailjs/browser`, `@fontsource/shojumaru`, `@fontsource/arimo`

**Storage**: nenhum banco e nada gravado no navegador (a animação toca a cada carregamento da Home)

**Testing**: Vitest + jsdom + Testing Library (`react`, `user-event`, `jest-dom`); EmailJS
simulado; roteiro manual no [quickstart.md](./quickstart.md) para layout, animação, envio real
e Lighthouse

**Target Platform**: navegadores atuais (Chrome, Edge, Firefox, Safari — duas últimas
versões; iOS Safari e Chrome Android), 360px a 1920px

**Project Type**: aplicação web estática (SPA de página única, sem backend)

**Performance Goals**: conteúdo da Home legível e acionável em ≤ 2 s em 4G (SC-006);
Lighthouse Performance ≥ 90 e Accessibility = 100 no celular e no computador; JS inicial
≤ 120 KB gzip; transições a 60 fps

**Constraints**: sem rolagem horizontal de 360 a 1920px; sem backend nem banco; nenhum
segredo versionado; animação de entrada ≤ 6 s e nunca bloqueando o conteúdo;
`prefers-reduced-motion` respeitado

**Scale/Scope**: 7 telas, 6 experiências, 6 projetos, 6 grupos de habilidades, 1 formulário;
tráfego baixo (limite gratuito do EmailJS: 200 e-mails/mês)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| # | Princípio | Como o plano atende | Status |
|---|---|---|---|
| I | Spec antes de código | Todos os requisitos vêm da spec; mudanças (ex.: contraste, abaixo) voltam à spec antes do código | ✅ |
| II | Fidelidade ao design e conteúdo | `design.md` extraído do Figma v2; conteúdo copiado de `conteudo.md`; teste automático compara os textos com `conteudo.md`; divergências listadas em `design.md` | ✅ (ver ajustes A1–A2) |
| III | Só link que funciona | `links` opcionais nos projetos; `sourceRepoUrl: null` oculta "Código deste portfólio"; teste garante que só Tutela F.C e UAIfood têm botão | ✅ |
| IV | Simplicidade | Site estático; 5 dependências de execução, cada uma justificada em research.md (R1–R3, R10); carrossel, roteamento e animação sem bibliotecas | ✅ |
| V | Responsividade | Limite único 1024px (CSS `lg` + `matchMedia`); trilho por `transform`; checagem de overflow em 9 larguras | ✅ |
| VI | Acessibilidade | Teclado, `inert` nas telas fora de vista, foco visível, `aria-current`, `aria-live`, alt, `prefers-reduced-motion`; contraste AA garantido pelos ajustes A1–A2 (aprovados) | ✅ |
| VII | Desempenho | Fontes locais com `swap`; imagens WebP com tamanhos; sprites só pré-carregados quando a intro toca; conteúdo no DOM desde o início | ✅ |
| VIII | Segurança e privacidade | `.env` no `.gitignore` (criado antes do primeiro commit); `.env.example` sem valores; variáveis na Netlify; EmailJS com domínios permitidos | ✅ |
| IX | Verificável | Cada história tem testes automatizados + passos manuais no quickstart, incluindo envio real | ✅ |
| X | Código legível | Componentes pequenos por tela/peça; conteúdo em `src/content`; commits por tarefa | ✅ |

**Resultado**: aprovado. Ajustes A1–A3 aprovados pelo autor em 14/12/2026 e registrados na
spec (FR-002, FR-010), em `design.md` e em Complexity Tracking.

### Ajustes aprovados (divergências do Figma)

- **A1 – Vermelho sobre fundo escuro**: `#d31717` sobre `#333333` tem contraste ~2,4:1
  (mínimo AA 4,5:1). Nesses casos (link ativo do menu, instituição nos cards de Formação,
  item ativo do menu recolhível) usar `#ff7070` (~4,7:1). Sobre creme continua `#d31717`.
- **A2 – Placeholder**: `#3b3b3b` a 55% sobre branco (~3,1:1) passa para 75% (~5:1).
- **A3 – Contato ativo**: sublinhado **vermelho** (`#ff7070`, o tom de A1, para ter contraste
  sobre a navbar escura) de 2px abaixo do botão Contato + `aria-current="page"`.
- **A4 – Textos de interface**: mensagens do formulário e rótulos acessíveis aprovados e
  registrados em `referencias/conteudo.md` ("Textos de interface").
- **A5 – Somente v2**: textos antigos do frame Intro ignorados; vale `conteudo.md`.
- **A6 – Sem fundo de bambu** (análise de 14/12/2026): a Home usa só o fundo creme; o samurai
  parado usa o sprite `p6.png`; nada é exportado do Figma.
- **A7 – Textos alternativos e LinkedIn**: textos alternativos das imagens aprovados em
  `conteudo.md`; LinkedIn em minúsculas (`linkedin.com/in/willamesilvadev`).
- **A8 – Formulário**: limites de 100/254/5000 caracteres (Nome/E-mail/Mensagem) via
  `maxLength`; validação real com 2 envios (local e publicado).

### Re-check pós-design (Fase 1)

Revisado após data-model, contratos e quickstart: nenhum novo princípio afetado; nenhuma
dependência adicional; ajustes A1–A8 aprovados. ✅

## Project Structure

### Documentation (this feature)

```text
specs/001-portfolio-v2/
├── plan.md              # Este arquivo
├── research.md          # Fase 0: decisões técnicas e alternativas
├── data-model.md        # Fase 1: tipos do conteúdo e estados
├── quickstart.md        # Fase 1: como rodar e validar cada história
├── contracts/
│   ├── navigation.md    # hashes, teclado, histórico, eventos de tela
│   ├── contact-email.md # parâmetros do EmailJS, estados e mensagens
│   └── intro.md         # regra de exibição e API da animação
├── checklists/requirements.md
└── tasks.md             # Fase 2 (/speckit-tasks)
```

### Source Code (repository root)

```text
.
├── index.html                  # fundo preto inline só quando a intro vai tocar
├── netlify.toml                # build, publish, Node, cabeçalhos de cache
├── package.json
├── vite.config.ts              # React + Tailwind + configuração do Vitest
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
├── .oxlintrc.json
├── .env.example                # VITE_EMAILJS_* sem valores
├── .env                        # valores reais (ignorado pelo git)
├── .gitignore
├── public/
│   └── favicon.svg
├── src/
│   ├── main.tsx
│   ├── App.tsx                 # escolhe DesktopLayout ou MobileLayout
│   ├── index.css               # @import tailwind, @theme (cores, fontes), estilos base
│   ├── content/                # SOMENTE dados (Princípio X)
│   │   ├── types.ts
│   │   ├── site.ts             # nome, currículo, pasta de certificados, sourceRepoUrl
│   │   ├── screens.ts          # 7 telas: id, hash, rótulo, número
│   │   ├── home.ts · about.ts · experience.ts · projects.ts
│   │   ├── skills.ts · education.ts · contact.ts
│   ├── hooks/
│   │   ├── useIsDesktop.ts     # matchMedia(min-width: 1024px)
│   │   ├── useReducedMotion.ts
│   │   ├── useScreenNavigation.ts  # índice atual, hash, history, setas do teclado
│   │   └── useActiveSection.ts     # IntersectionObserver (celular)
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── MobileMenu.tsx
│   │   │   ├── Pagination.tsx
│   │   │   ├── DesktopLayout.tsx   # trilho horizontal + inert
│   │   │   └── MobileLayout.tsx    # seções empilhadas
│   │   ├── screens/
│   │   │   ├── HomeScreen.tsx · AboutScreen.tsx · ExperienceScreen.tsx
│   │   │   ├── ProjectsScreen.tsx · SkillsScreen.tsx · EducationScreen.tsx
│   │   │   └── ContactScreen.tsx
│   │   ├── projects/
│   │   │   ├── ProjectCard.tsx
│   │   │   └── ProjectCarousel.tsx
│   │   ├── contact/
│   │   │   ├── ContactForm.tsx
│   │   │   └── ContactChannels.tsx
│   │   └── ui/
│   │       ├── Button.tsx · ExternalLink.tsx · Tag.tsx · SectionTitle.tsx
│   ├── intro/
│   │   ├── shouldPlayIntro.ts  # regra de exibição (pura, testável)
│   │   ├── samuraiIntro.ts     # adaptação de referencias/intro/samurai-intro.js
│   │   ├── SamuraiIntro.tsx    # monta/desmonta a animação
│   │   └── BreathingSamurai.tsx
│   ├── services/
│   │   └── sendContactMessage.ts   # único ponto que conhece o EmailJS
│   └── assets/
│       ├── intro/p1.png … p6.png   # só os sprites escuros
│       ├── images/foto.webp        # sem fundo de bambu; samurai parado = intro/p6.png
│       └── projects/pouso-*.webp · uaifood-*.webp · writeim-*.webp
└── tests/
    ├── setup.ts                # jest-dom, mocks de matchMedia/IO/localStorage
    ├── content/content-fidelity.test.ts   # textos ⊂ conteudo.md; links permitidos
    ├── navigation/desktop-navigation.test.tsx
    ├── navigation/mobile-navigation.test.tsx
    ├── links/links.test.tsx
    ├── projects/carousel.test.tsx
    ├── contact/contact-form.test.tsx
    └── intro/should-play-intro.test.ts
```

**Structure Decision**: projeto único de front-end na raiz (sem `frontend/`/`backend/`, pois
não há backend). Conteúdo em `src/content`, apresentação em `src/components`, lógica de
navegação em `src/hooks`, integração externa isolada em `src/services`, animação em
`src/intro`. Testes em `tests/` espelhando as histórias de usuário.

## Decisões técnicas (resumo)

Justificativas completas e alternativas em [research.md](./research.md).

| Tema | Decisão | Por quê |
|---|---|---|
| Base | Vite + React 19 + TS strict | Pedido do autor; build estático; tipos no conteúdo |
| Estilo | Tailwind 4 com tokens em `@theme` | Cores/fontes do Figma num só lugar; `lg:` = 1024px |
| Fontes | `@fontsource` local, `swap` | Sem servidor de terceiros; texto visível já no início |
| Navegação | Trilho com `translateX`, `inert` nas telas ocultas, hash + `pushState` | Sem rolagem horizontal; Tab só na tela visível; "Voltar" funciona |
| Celular | Seções empilhadas + `IntersectionObserver` | Rolagem vertical nativa; destaque da seção atual |
| Carrossel | Componente próprio, 2 páginas, CSS subgrid | Sem dependência; alinhamento sem JS |
| Formulário | EmailJS (`name`, `email`, `message`), honeypot, máquina de estados | Sem backend; envio real; sem duplicidade |
| Animação | Porte de `samurai-intro.js` (sem flash branco, só sprites escuros) | Reaproveita o ajuste fino já feito |
| Imagens | WebP gerado uma vez com `npx sharp-cli`, `lazy` fora da 1ª tela | Desempenho sem dependência de build |
| Testes | Vitest + Testing Library; layout/animação no roteiro manual | jsdom não mede layout |
| Deploy | Netlify, variáveis `VITE_EMAILJS_*` no painel antes do build | Vite embute as variáveis no build |

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| A1: vermelho `#ff7070` em texto sobre `#333333` (difere do Figma) | Princípio VI exige contraste AA (4,5:1); `#d31717` sobre `#333333` dá ~2,4:1 | Manter `#d31717` reprova o contraste; trocar para creme perde o destaque de "ativo" |
| A2: placeholder a 75% em vez de 55% | Contraste AA do texto de exemplo | 55% dá ~3,1:1 |
| A3: sublinhado vermelho `#ff7070` no botão Contato quando ativo | FR-010 exige destacar a tela atual; o Figma não define esse estado | Não indicar deixaria Contato sem destaque visual |
| Layout de celular derivado (sem frames no Figma) | FR-020–FR-022 exigem o modo celular | Não há fonte de verdade; regras derivadas em `design.md`, aprovadas pelo autor |
