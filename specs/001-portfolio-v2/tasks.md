---

description: "Lista de tarefas do Portfólio Pessoal v2"
---

# Tasks: Portfólio Pessoal v2

**Input**: documentos em `specs/001-portfolio-v2/` — [plan.md](./plan.md), [spec.md](./spec.md),
[research.md](./research.md), [data-model.md](./data-model.md), [contracts/](./contracts/),
[quickstart.md](./quickstart.md); fontes da verdade `referencias/conteudo.md` (textos) e
`referencias/design.md` (visual).

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: incluídos — o plano define Vitest + Testing Library (EmailJS simulado) e o
Princípio IX exige testar botões, links e formulário antes de concluir. Os testes de cada
história vêm antes da implementação e devem falhar primeiro.

**Organization**: tarefas agrupadas por história de usuário, em ordem de prioridade. Cada
tarefa deve ser verificável em poucos minutos e gerar **um commit** (Princípio X).

## Format: `[ID] [P?] [Story] Description`

- **[P]**: pode ser feita em paralelo (arquivos diferentes, sem depender de tarefa incompleta)
- **[Story]**: história de usuário (US1–US5 da spec)
- Caminhos relativos à raiz do repositório (projeto único: `src/`, `tests/`)

### Mapa das histórias

| Grupo pedido | Histórias | Fases |
|---|---|---|
| 1. Base | — | Fase 1 (Setup) + Fase 2 (Fundação) |
| 2. P1 | US1 Navegação e sete telas · US2 Links · US3 Carrossel | Fases 3, 4, 5 |
| 3. P2 | US4 Formulário | Fase 6 |
| 4. P3 | US5 Animação de entrada | Fase 7 |
| 5. Acabamento | — | Fase 8 |

---

## Phase 1: Setup (infraestrutura do projeto)

**Purpose**: projeto Vite rodando, testes e lint configurados, sem nenhum segredo no git.

- [X] T001 Inicializar o git na raiz (`git init`, branch `001-portfolio-v2`) e confirmar que `git check-ignore .env` imprime `.env` e que `.env.example` está sem valores; primeiro commit só com `.gitignore`, `.env.example`, `.specify/`, `.claude/skills/`, `specs/`, `referencias/` e `PROMPTS.md`
- [X] T002 Gerar o template Vite `react-ts` numa pasta temporária e copiar para a raiz `package.json`, `index.html`, `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `eslint.config.js`, `src/main.tsx`, `src/App.tsx`, `src/vite-env.d.ts` (sem sobrescrever `.gitignore`/`.env*`); remover os arquivos de demonstração (`src/App.css`, `src/assets/react.svg`, `public/vite.svg`); `index.html` com `lang="pt-BR"`
- [X] T003 Instalar dependências em `package.json`: `@emailjs/browser`, `@fontsource/shojumaru`, `@fontsource/arimo`, `tailwindcss`, `@tailwindcss/vite`; dev: `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom`; scripts `test` (`vitest run`), `test:watch`, `lint`; `"engines": { "node": ">=22" }`
- [X] T004 [P] Configurar `vite.config.ts` com os plugins React e Tailwind e o bloco `test` (`environment: 'jsdom'`, `setupFiles: ['tests/setup.ts']`, `globals: true`)
- [X] T005 [P] Criar `tests/setup.ts`: `@testing-library/jest-dom`, mock controlável de `matchMedia` (função `setViewportWidth(px)` e `setReducedMotion(bool)`), mock de `IntersectionObserver`, stub de `Element.prototype.scrollIntoView`, limpeza de `localStorage` e de `location.hash` entre testes
- [X] T006 [P] Ajustar `.oxlintrc.json` (o template do Vite 8 usa oxlint no lugar do ESLint; plugins react, typescript e jsx-a11y) e confirmar `npm run lint` sem erros
- [X] T007 [P] Criar `netlify.toml` com `command = "npm run build"`, `publish = "dist"`, `NODE_VERSION = "22"` e cabeçalho `Cache-Control: public, max-age=31536000, immutable` para `/assets/*` (research.md R16)

**Checkpoint**: `npm run dev` abre uma página em branco sem erros; `npm test` roda (0 testes) e `npm run lint` passa.

---

## Phase 2: Foundational (base: cores, fontes, dados, recursos)

**Purpose**: tokens de design, fontes, conteúdo tipado, imagens e peças de UI que todas as histórias usam.

**⚠️ CRITICAL**: nenhuma história começa antes desta fase.

- [X] T008 Criar `src/index.css` com `@import "tailwindcss"` e `@theme`: cores `ink #333333`, `cream #fffdd0`, `blood #d31717`, `blood-on-dark #ff7070`, `muted #3b3b3b`, `white #ffffff`, `media #edebd9`, `form #fffff2`, `field #999999`, `intro #0a0a0a`; fontes `display` (Shojumaru) e `body` (Arimo); estilos base (`body` creme, texto `ink`, Arimo) e foco visível global (`:focus-visible` com contorno de 3px) conforme `referencias/design.md`
- [X] T009 Importar as fontes em `src/main.tsx` (`@fontsource/shojumaru/400.css`, `@fontsource/arimo/400.css`, `@fontsource/arimo/700.css`) e o `src/index.css`
- [X] T010 Criar `src/content/types.ts` com todos os tipos de [data-model.md](./data-model.md): `Screen`, `SiteInfo`, `HomeContent`, `AboutContent`, `Experience`, `Project`, `SkillGroup`, `Education`, `ContactChannel`, `ContactContent`, `UiText`
- [X] T011 [P] Criar `src/content/screens.ts` com as 7 telas na ordem fixa (data-model.md `Screen.id`, `Screen.number`, `Screen.label`, `Screen.menuLabel`) e a função `paginationLabel(screen)` → `"04 / 07 Projetos"`
- [X] T012 [P] Criar `src/content/site.ts` (data-model.md `SiteInfo.ownerName`, `SiteInfo.resumeUrl`, `SiteInfo.certificatesUrl`, `SiteInfo.sourceRepoUrl` = `null`, `SiteInfo.footer`) com os valores de `referencias/conteudo.md`
- [X] T013 [P] Criar `src/content/home.ts` e `src/content/about.ts` (data-model.md `HomeContent`, `AboutContent.photo.alt`) copiando os textos de `referencias/conteudo.md`, incluindo o texto alternativo da foto
- [X] T014 [P] Criar `src/content/experience.ts` com as 6 experiências na ordem do arquivo (data-model.md `Experience.period`, `Experience.company`, `Experience.tags`)
- [X] T015 [P] Criar `src/content/projects.ts` com os 6 projetos (data-model.md `Project.id`, `Project.media`, `Project.links`, `Project.tags`): links só em Tutela F.C (`site`) e UAIfood (`code`); `alt` das imagens vem de "Textos alternativos das imagens" em `conteudo.md`
- [X] T016 [P] Criar `src/content/skills.ts` e `src/content/education.ts` (data-model.md `SkillGroup`, `Education`, `certificatesCta`)
- [X] T017 [P] Criar `src/content/contact.ts` (LinkedIn em minúsculas; data-model.md `ContactChannel.display`, `ContactChannel.href`, `ContactChannel.newTab`, `ContactContent.form`) e `src/content/uiText.ts` com a seção "Textos de interface" de `referencias/conteudo.md`
- [X] T018 Criar `tests/content/content-fidelity.test.ts`: lê `referencias/conteudo.md` e falha se algum texto exportado por `src/content/*.ts` (exceto URLs/ids) não existir nele (espaços normalizados, sem pontuação final de lista); verifica que todos os `href` estão numa lista permitida (spec FR-030 a FR-035)
- [X] T019 [P] Gerar `src/assets/images/foto.webp` (quadrado 800×800, recorte rosto e ombros) a partir de `referencias/foto.jpg` com `npx sharp-cli` (sem adicionar ao `package.json`)
- [X] T020 [P] Baixar `Pouso.PNG`, `Uaifood.webp` e `WriteIm.webp` de `https://willamesilva.netlify.app/assets/projects/` e gerar `src/assets/projects/{pouso,uaifood,writeim}-480.webp` e `-960.webp` com `npx sharp-cli`
- [X] T021 [P] Copiar somente `p1.png`–`p6.png` de `referencias/intro/sprites/` para `src/assets/intro/` (nunca as versões `claro`)
- [x] T022 Cancelada (análise de 14/12/2026): fundo de bambu fora do escopo; o samurai parado usa `src/assets/intro/p6.png` (pose final da referência), sem exportar nada do Figma
- [X] T023 [P] Criar `src/hooks/useIsDesktop.ts` (`matchMedia('(min-width: 1024px)')`, reage a mudanças) e `src/hooks/useReducedMotion.ts`
- [X] T024 [P] Criar `src/components/ui/Button.tsx` (primário e secundário, medidas de `design.md`), `src/components/ui/Tag.tsx` (variantes clara/escura), `src/components/ui/SectionTitle.tsx` (`h2` Shojumaru 52/36px, `tabIndex={-1}`) e `src/components/ui/ExternalLink.tsx` (`target="_blank"`, `rel="noopener noreferrer"`, texto oculto `uiText.newTab` "(abre em nova aba)")
- [X] T025 Substituir `src/App.tsx` por uma página provisória com a navbar `ink` mostrando "Willame Silva" (Shojumaru) e o título da Home (Shojumaru 56) sobre creme, para validar cores e fontes

**Checkpoint**: `npm test` passa (fidelidade do conteúdo); `npm run dev` mostra marca e título com as fontes e cores corretas — base demonstrável.

---

## Phase 3: User Story 1 - Navegar pelas sete telas (Priority: P1) 🎯 MVP

**Goal**: sete telas com o conteúdo de `conteudo.md`; no computador, trilho horizontal com menu, paginação, setas e histórico; no celular, seções empilhadas com menu recolhível.

**Independent Test**: quickstart.md › US1 (passos 1–10) e checagem de overflow nas 9 larguras.

### Tests for User Story 1

- [X] T026 [P] [US1] Escrever `tests/navigation/desktop-navigation.test.tsx` conforme [contracts/navigation.md](./contracts/navigation.md): clique no menu troca a tela, `aria-current` e texto "04 / 07 Projetos"; anterior/próxima e desabilitação nas pontas; ←/→ trocam de tela mas são ignoradas com foco em `input`/`textarea`; `pushState` com o hash; `popstate` volta; hash desconhecido abre Home; URL `#contato` abre Contato; "Ver projetos" leva a Projetos
- [X] T027 [P] [US1] Escrever `tests/navigation/mobile-navigation.test.tsx`: sem paginação; botão do menu com `aria-expanded`; item chama `scrollIntoView` e fecha o menu; `Esc` fecha e devolve o foco ao botão; sete seções com `id` igual ao hash

### Implementation for User Story 1

- [X] T028 [P] [US1] Criar `src/hooks/useScreenNavigation.ts` (data-model.md `NavigationState.currentIndex`, `NavigationState.direction`): `goTo`, `next`, `prev`, sincronização com hash via `pushState`/`popstate`/`hashchange`, setas do teclado com as exceções do contrato
- [X] T029 [P] [US1] Criar `src/hooks/useActiveSection.ts` com `IntersectionObserver` (seção com maior área visível)
- [X] T030 [P] [US1] Criar `src/components/layout/Navbar.tsx` (72px, padding 80px, gap 36px): marca → Home, links com `aria-current="page"` e texto ativo `blood-on-dark`, botão Contato vermelho com sublinhado `blood-on-dark` de 2px quando ativo (spec FR-010)
- [X] T031 [P] [US1] Criar `src/components/layout/MobileMenu.tsx`: navbar 64px, botão "Abrir menu"/"Fechar menu" (`uiText`), painel `ink` com os sete itens, item ativo `blood-on-dark`, `Esc` e retorno de foco
- [X] T032 [P] [US1] Criar `src/components/layout/Pagination.tsx`: pílula `ink` raio 30, setas com `aria-label` "Tela anterior"/"Próxima tela", texto de `paginationLabel`, botões `disabled` nas pontas, região `aria-live="polite"`
- [X] T033 [P] [US1] Criar `src/components/screens/HomeScreen.tsx` (fundo creme, sem bambu): linha de apoio, título, subtítulo e botão "Ver projetos" que leva à tela Projetos (data-model.md `HomeContent.primaryCta.target` = `projetos`, via prop `onNavigate`), layout de `design.md` (x 160, centralizado na vertical; celular 36–44px)
- [X] T034 [P] [US1] Criar `src/components/screens/AboutScreen.tsx`: foto circular 400px (240px no celular) com sombra e `alt` (data-model.md `AboutContent.photo.alt`), título e dois parágrafos
- [X] T035 [P] [US1] Criar `src/components/screens/ExperienceScreen.tsx` com o item de experiência (borda superior 20%, grade 3×2 no computador, 1–2 colunas no celular)
- [X] T036 [P] [US1] Criar `src/components/projects/ProjectCard.tsx` (357px, raio 12, sombra): mídia `label` sobre `ink` ou imagem `fit` sobre `media` com `srcset` 480/960, `loading="lazy"`, `width`/`height` (data-model.md `Project.media`); origem, título, descrição e tags (sem botões de link ainda)
- [X] T037 [US1] Criar `src/components/screens/ProjectsScreen.tsx` exibindo os 6 `ProjectCard` numa grade simples (provisória até a US3)
- [X] T038 [P] [US1] Criar `src/components/screens/SkillsScreen.tsx` (fundo `ink`, grupos 3×2 com tags claras, bloco "Como trabalho")
- [X] T039 [P] [US1] Criar `src/components/screens/EducationScreen.tsx` (cards `ink` com sombra dura, curso em branco, instituição `blood-on-dark`, card de certificados), sem o link do Drive ainda
- [X] T040 [P] [US1] Criar `src/components/screens/ContactScreen.tsx` com título, texto de chamada e rodapé (`SiteInfo.footer`), deixando as áreas de canais e formulário como props/slots
- [X] T041 [US1] Criar `src/components/layout/DesktopLayout.tsx`: trilho `flex` de 7 telas com `translateX(-i×100%)` (500 ms, sem transição com movimento reduzido), `inert` nas telas ocultas, cada tela `h-[calc(100dvh-72px)] overflow-y-auto` com espaço para a paginação, foco no `SectionTitle` ao navegar, `body` sem rolagem horizontal
- [X] T042 [US1] Criar `src/components/layout/MobileLayout.tsx`: sete `<section id>` empilhadas, `scroll-margin-top` da navbar, menu recolhível ligado a `scrollIntoView` (instantâneo com movimento reduzido) e `replaceState`, destaque via `useActiveSection`
- [X] T043 [US1] Montar `src/App.tsx`: escolhe `DesktopLayout` ou `MobileLayout` com `useIsDesktop`, preservando a tela/seção atual ao trocar de modo (contracts/navigation.md › Troca de modo)
- [X] T044 [US1] Rodar `npm test` e o roteiro manual quickstart.md › US1 (passos 1–10 + 9 larguras); corrigir o que falhar e fazer commit

**Checkpoint**: site navegável nos dois modos com todo o conteúdo — MVP demonstrável.

---

## Phase 4: User Story 2 - Links, currículo e certificados (Priority: P1)

**Goal**: todos os botões e links funcionando, abrindo na aba correta; só links que funcionam aparecem.

**Independent Test**: quickstart.md › US2 (tabela de links).

### Tests for User Story 2

- [X] T045 [P] [US2] Escrever `tests/links/links.test.tsx`: `href`, `target="_blank"` e `rel` de currículo, certificados, LinkedIn, GitHub, WhatsApp (`https://wa.me/5598982221376`) e projetos; e-mail como `mailto:` sem nova aba; só Tutela F.C e UAIfood com botão de projeto; "Código deste portfólio" ausente com `sourceRepoUrl: null` e presente quando preenchido; textos ocultos "(abre em nova aba)"

### Implementation for User Story 2

- [X] T046 [P] [US2] Adicionar o botão secundário "Baixar currículo" (`ExternalLink` para data-model.md `SiteInfo.resumeUrl`) em `src/components/screens/HomeScreen.tsx`
- [X] T047 [P] [US2] Adicionar o link "Para ver todos os certificados, basta clicar aqui ↑" (data-model.md `SiteInfo.certificatesUrl`) em `src/components/screens/EducationScreen.tsx`
- [X] T048 [P] [US2] Criar `src/components/contact/ContactChannels.tsx` (rótulo em negrito + valor; data-model.md `ContactChannel.href`, `ContactChannel.newTab`) e encaixá-lo em `src/components/screens/ContactScreen.tsx`
- [X] T049 [P] [US2] Adicionar a linha de link em `src/components/projects/ProjectCard.tsx` ("Ver site"/"Código no GitHub", Arimo Bold 15) renderizada só quando data-model.md `Project.links` tiver o destino
- [X] T050 [US2] Renderizar no rodapé de `src/components/screens/ContactScreen.tsx` o link "Código deste portfólio" somente se data-model.md `SiteInfo.sourceRepoUrl` não for `null` (spec FR-033)
- [X] T051 [US2] Rodar `npm test` e clicar em cada link da tabela quickstart.md › US2 nos dois modos; commit

**Checkpoint**: US1 + US2 funcionando — todos os destinos verificados.

---

## Phase 5: User Story 3 - Carrossel de projetos (Priority: P1)

**Goal**: três cards por vez no computador, deslizando com setas e contador; lista vertical no celular; conteúdo alinhado entre cards.

**Independent Test**: quickstart.md › US3 (passos 1–4).

### Tests for User Story 3

- [X] T052 [P] [US3] Escrever `tests/projects/carousel.test.tsx`: estado inicial "1–3 de 6" com "Projetos anteriores" desabilitada; "Próximos projetos" leva a "4–6 de 6" e se desabilita; cards fora da vista com `inert`; setas acionáveis por teclado; no celular, 6 cards e nenhuma seta/contador

### Implementation for User Story 3

- [X] T053 [US3] Converter `src/components/projects/ProjectCard.tsx` para `grid-template-rows: subgrid` (6 linhas: mídia, origem, título, descrição, tags, link) para alinhar o conteúdo entre cards (spec FR-043)
- [X] T054 [US3] Criar `src/components/projects/ProjectCarousel.tsx` (data-model.md `CarouselState.page`): janela 1120px, trilho com `translateX` em passos de 3 cards (~450 ms, sem transição com movimento reduzido), contador `aria-live` "1–3 de 6", setas circulares 47px (habilitada `ink`; desabilitada com borda e 40%), `inert` nos cards ocultos; no celular, lista vertical sem controles
- [X] T055 [US3] Usar `ProjectCarousel` em `src/components/screens/ProjectsScreen.tsx` com o cabeçalho de `design.md` (título à esquerda, contador e setas à direita)
- [X] T056 [US3] Rodar `npm test` e quickstart.md › US3 (incluindo conferir a mesma altura de início de título/descrição/tags/link); commit

**Checkpoint**: grupo P1 completo (US1–US3) — portfólio publicável sem formulário e sem animação.

---

## Phase 6: User Story 4 - Formulário de contato (Priority: P2)

**Goal**: mensagem chega de verdade ao e-mail do autor, com estados de enviando, sucesso e erro na página.

**Independent Test**: quickstart.md › US4 (automático + envio real, passos 1–4).

### Tests for User Story 4

- [X] T057 [P] [US4] Escrever `tests/contact/contact-form.test.tsx` com `vi.mock('@emailjs/browser')`: campos obrigatórios, e-mail inválido, "Enviando…" com botão desabilitado e `aria-busy`, segundo clique/Enter não chama o serviço de novo, sucesso limpa os campos (`role="status"`), erro mantém os campos (`role="alert"`), honeypot não chama o serviço, `window.alert` nunca chamado, parâmetros enviados `{ name, email, message }` com `trim`

### Implementation for User Story 4

- [X] T058 [P] [US4] Criar `src/services/sendContactMessage.ts` conforme [contracts/contact-email.md](./contracts/contact-email.md): lê `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`; retorna `{ ok }` ou `{ ok: false, reason: 'config' | 'network' | 'rejected' }`; timeout de 15 s; nunca lança exceção
- [X] T059 [P] [US4] Criar `src/services/validateContactMessage.ts` com as regras de data-model.md `ContactMessage.name`, `ContactMessage.email`, `ContactMessage.message` e `ContactMessage.company`, devolvendo erros por campo com os textos de `uiText`
- [X] T060 [US4] Criar `src/components/contact/ContactForm.tsx` com o visual de `design.md` (cartão `form` 520px, raio 16, campos brancos com borda `field`, placeholder a 75%, botão de largura total), `label` ligados aos campos, `autocomplete`, `maxLength` de data-model.md `ContactMessage.name` (100), `ContactMessage.email` (254) e `ContactMessage.message` (5000), e o campo isca oculto `company` (data-model.md `ContactMessage.company`)
- [X] T061 [US4] Implementar em `src/components/contact/ContactForm.tsx` a máquina de estados data-model.md `FormStatus` (`idle → sending → success | error`): bloqueio de duplo envio, `aria-invalid`/`aria-describedby`, foco no primeiro campo inválido, mensagens de `uiText` em `role="status"`/`role="alert"`, campos mantidos no erro e limpos no sucesso
- [X] T062 [US4] Encaixar `ContactForm` na coluna direita de `src/components/screens/ContactScreen.tsx` (empilhado no celular)
- [X] T063 [US4] Painel do EmailJS (verificado em 14/12/2026: Reply-To `{{email}}` ✅; parâmetros `name`/`email`/`message` ✅; nenhum domínio restrito ainda; "To Email" trocado de hotmail para `willamesilvaop@gmail.com` em 14/12/2026, com autorização do autor ✅); depois rodar quickstart.md › US4 passos 1–4 (1 envio real em `npm run preview` + teste offline) e registrar o resultado (o 2º envio real é na T080, SC-005); commit. **Tentativa em 14/12/2026 (npm run preview):** o site enviou `name`/`email`/`message` corretamente, mas o EmailJS respondeu 412: "Outlook: Invalid grant. Please reconnect your Outlook account" (o serviço antigo era uma conta Outlook cuja autorização venceu). O formulário mostrou o erro e manteve os campos, como na spec. Solução (14/12/2026): o autor conectou a conta Gmail e foi criado um serviço Gmail, cujo ID passou a ser o `VITE_EMAILJS_SERVICE_ID` do `.env` (e deve ser o valor cadastrado na Netlify, T079). **Envio real local às 11:36: EmailJS 200, "OK" no histórico, mensagem de sucesso na página e campos limpos ✅** (1/2 do SC-005)

**Checkpoint**: US1–US4 funcionando — formulário entrega mensagens reais.

---

## Phase 7: User Story 5 - Animação de entrada do samurai (Priority: P3)

**Goal**: a cada carregamento da Home no computador (inclusive F5), a sequência do samurai; depois, samurai "respirando" no canto; celular e movimento reduzido vão direto à Home.

**Independent Test**: quickstart.md › US5 (passos 1–8).

### Tests for User Story 5

- [X] T064 [P] [US5] Escrever `tests/intro/should-play-intro.test.ts` com a tabela de casos de [contracts/intro.md](./contracts/intro.md) (1ª visita, 2ª visita, `?intro`, movimento reduzido, celular, `#projetos`, `localStorage` inacessível)

### Implementation for User Story 5

- [X] T065 [P] [US5] Criar `src/intro/shouldPlayIntro.ts` (função pura do contrato) e o leitor/gravador seguro da chave `samuraiIntroVista` (data-model.md `IntroState`)
- [X] T066 [P] [US5] Criar `src/intro/BreathingSamurai.tsx`: sprite final decorativo (`alt=""`), no computador caixa 316×264 a ~92px da direita e ~129px da base da Home com animação CSS de escala 1→1,02 em ~4 s; no celular ~140px, estático, sem cobrir texto; sem animação com movimento reduzido
- [X] T067 [US5] Colocar `BreathingSamurai` em `src/components/screens/HomeScreen.tsx` (computador e celular, spec FR-063, FR-066)
- [X] T068 [US5] Portar `referencias/intro/samurai-intro.js` para `src/intro/playSamuraiIntro.ts` com a API `playSamuraiIntro({ getTarget, onTextReveal, onDone })` do contrato: sprites importados de `src/assets/intro/`, elemento `flash` removido, posição final a partir de `target`, limpeza completa, recalcular no `resize`, `?t=` só em `import.meta.env.DEV`
- [X] T069 [US5] Em `index.html`, script inline mínimo que aplica a cobertura preta `intro` desde o primeiro quadro apenas quando as condições do contrato valem (largura ≥ 1024, hash vazio/`#home`, sem movimento reduzido, sem a chave ou com `?intro`); a cobertura é só visual (`aria-hidden`, `pointer-events: none`). As condições MUST ser idênticas às de `src/intro/shouldPlayIntro.ts`, com comentário nos dois arquivos apontando um para o outro e para [contracts/intro.md](./contracts/intro.md)
- [X] T070 [US5] Criar `src/intro/SamuraiIntro.tsx`: decide com `shouldPlayIntro`, grava a chave ao iniciar, pré-carrega os sprites, oculta o `BreathingSamurai` durante a animação, chama `playSamuraiIntro` com a caixa do `BreathingSamurai`, remove a cobertura no fim (redimensionar não interrompe a animação, spec › Casos-limite); se a cobertura existir mas `shouldPlayIntro` for falso, removê-la imediatamente (proteção contra divergência com T069); montar em `src/App.tsx`
- [X] T071 [US5] Em `src/components/screens/HomeScreen.tsx`, revelar linha de apoio → título → subtítulo → botões (só `opacity`, ~150 ms entre eles) ao receber `onTextReveal`; sem intro, textos visíveis desde o início
- [X] T072 [US5] Rodar `npm test` e quickstart.md › US5 passos 1–8 (incluindo conferência quadro a quadro: sem branco, samurai sempre escuro, feixe uma vez, ≤ 6 s); commit

**Checkpoint**: todas as histórias funcionando.

---

## Phase 8: Polish & Cross-Cutting Concerns (acabamento)

**Purpose**: responsividade, acessibilidade, desempenho, testes finais e deploy.

- [X] T073 [P] Revisão de responsividade nas 9 larguras do quickstart (360–1920px) com o teste `scrollWidth <= innerWidth`; corrigir em `src/components/**` qualquer rolagem horizontal ou texto cortado (spec FR-070, SC-003)
- [X] T074 [P] Revisão de acessibilidade: percurso só com teclado em todas as telas, foco visível, `inert`, `aria-current`, textos alternativos, contraste (`blood-on-dark` sobre `ink`); Lighthouse Accessibility = 100 em `npm run preview` (SC-008)
- [X] T075 [P] Revisão de desempenho: `npm run build` com JS inicial ≤ 120 KB gzip, imagens com `width`/`height` e `lazy` fora da Home, sprites carregados só com a intro; Lighthouse Performance ≥ 90 e Home acionável em ≤ 2 s com "Fast 4G" (SC-006)
- [X] T076 [P] Completar `index.html` (título "Willame Silva", `meta description` com o título da Home de `conteudo.md`, `theme-color #333333`) e `public/favicon.svg`
- [X] T077 Auditoria de segredos: `git grep -n "service_\|template_\|dznX"` não encontra nada fora do `.env`; `.env.example` sem valores; `git status` não lista `.env` (Princípio VIII)
- [X] T078 Rodar a validação completa: `npm test`, `npm run lint`, `npm run build` e quickstart.md › "Qualidade final"
- [ ] T079 Deploy na Netlify (conta do autor; o repositório já está conectado ao site): cadastrar `VITE_EMAILJS_SERVICE_ID` (o ID do serviço Gmail, o mesmo do `.env` local), `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY` antes do primeiro build, publicar `dist/` e adicionar o domínio publicado aos domínios permitidos do EmailJS (ações na conta do autor)
- [ ] T080 Validar o site publicado: tabela de links (quickstart.md › US2), envio real (US4 passo 5), animação na 1ª visita (US5) e Lighthouse no endereço público
- [ ] T081 Quando o autor informar o repositório do código: preencher data-model.md `SiteInfo.sourceRepoUrl` em `src/content/site.ts`, enviar o código para esse repositório, confirmar o link "Código deste portfólio" (spec FR-033) e republicar

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Fase 1)**: sem dependências; T001 → T002 → T003, depois T004–T007 em paralelo.
- **Fundação (Fase 2)**: depende da Fase 1; T008–T010 primeiro; T011–T017, T019–T021, T023 e T024 em paralelo; T018 depois de T011–T017; T025 por último. **Bloqueia todas as histórias.**
- **US1 (Fase 3)**: depende da Fase 2.
- **US2 (Fase 4)** e **US3 (Fase 5)**: dependem da US1 (editam as telas e o `ProjectCard` criados nela); US2 e US3 podem andar em paralelo, exceto T049 × T053 (mesmo arquivo `ProjectCard.tsx`: fazer T049 antes de T053).
- **US4 (Fase 6)**: depende da Fase 2 e da `ContactScreen` (T040); independe de US2/US3.
- **US5 (Fase 7)**: depende da Fase 2 e da `HomeScreen` (T033); independe de US2–US4.
- **Acabamento (Fase 8)**: depois das histórias desejadas; T081 depende da informação do autor.

### User Story Dependencies

```text
Setup → Fundação → US1 ─┬─▶ US2 ─┐
                        ├─▶ US3 ─┼─▶ Acabamento → Deploy
                        ├─▶ US4 ─┤
                        └─▶ US5 ─┘
```

### Within Each User Story

- Testes escritos primeiro e falhando.
- Hooks e serviços → componentes → montagem no layout/tela → validação manual + commit.

### Parallel Opportunities

- Fase 1: T004, T005, T006, T007.
- Fase 2: T011–T017 (um arquivo de conteúdo cada), T019–T021 (recursos), T023, T024.
- US1: T026–T027 (testes); T028–T036, T038–T040 (hooks, navbar, menu, paginação e telas).
- US2: T045–T049.
- US4: T057–T059.
- US5: T064–T066.
- Acabamento: T073–T076.
- Depois da US1, US4 e US5 podem seguir em paralelo com US2/US3.

---

## Parallel Example: User Story 1

```bash
# Testes da US1 juntos:
Task: "tests/navigation/desktop-navigation.test.tsx"
Task: "tests/navigation/mobile-navigation.test.tsx"

# Peças independentes da US1 juntas:
Task: "src/hooks/useScreenNavigation.ts"
Task: "src/components/layout/Navbar.tsx"
Task: "src/components/layout/Pagination.tsx"
Task: "src/components/screens/AboutScreen.tsx"
Task: "src/components/screens/SkillsScreen.tsx"
```

## Parallel Example: User Story 4

```bash
Task: "tests/contact/contact-form.test.tsx"
Task: "src/services/sendContactMessage.ts"
Task: "src/services/validateContactMessage.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1)

1. Fase 1 (Setup) → Fase 2 (Fundação).
2. Fase 3 (US1) → **parar e validar** com quickstart.md › US1.
3. Demonstrar: site navegável com todo o conteúdo.

### Incremental Delivery (cada grupo termina demonstrável)

1. **Base** (Fases 1–2) → página provisória com cores e fontes; testes de conteúdo passando.
2. **P1** (US1 → US2 → US3) → portfólio completo sem formulário e sem animação; pode ser publicado.
3. **P2** (US4) → formulário com envio real.
4. **P3** (US5) → animação de entrada.
5. **Acabamento** (Fase 8) → revisões, deploy e validação no endereço público.

---

### Ajuste pedido pelo autor (14/12/2026)

- [X] T082 [US5] Tocar a animação a cada carregamento da Home no computador (inclusive F5): remover a chave `samuraiIntroVista` e o `?intro` de `src/intro/shouldPlayIntro.ts`, `src/intro/SamuraiIntro.tsx`, `index.html` e `tests/intro/should-play-intro.test.ts` (contracts/intro.md › Regra de exibição); conferir no navegador e publicar
- [X] T083 [US5] Ocultar a paginação do computador enquanto a animação toca e mostrá-la com fade ao fim (spec FR-067): `src/components/layout/Pagination.tsx` lê `useIntro`; teste em `tests/navigation/desktop-navigation.test.tsx`; conferir no navegador e publicar
- [X] T084 [US1] Centralizar na horizontal o bloco de conteúdo das telas Sobre a Contato, com o título alinhado ao bloco e o texto interno à esquerda (spec FR-008, SC-009): `src/components/screens/screenStyles.ts` e as seis telas em `src/components/screens/`; Home inalterada; conferir em 1024, 1440 e 1920px e no celular, e publicar
- [X] T085 [US2] Transformar o cartão "Certificados em destaque" no link da pasta de certificados, com estados de mouse por cima (sobe sobre a base) e pressionado (afunda e volta), foco visível e sem movimento com "reduzir movimento"; o texto "…clicar aqui ↑" vira indicação sem link (spec FR-032): `src/components/screens/EducationScreen.tsx`; ajustar o teste de links; conferir no navegador e publicar
- [X] T086 [US1] Padronizar a posição dos títulos de Experiência a Contato: título a 48px do topo, 32px até o conteúdo, sem centralização vertical nessas cinco telas; Sobre e Home inalteradas (spec FR-009, SC-010): `src/components/screens/screenStyles.ts` e as cinco telas; medir em 1280×720, 1440×900 e 1920×1080 e no celular, e publicar
- [ ] T087 [US2] Abrir a pasta de certificados 1 s depois de soltar o clique ou o Enter no cartão, para ver o cartão subir de novo; uma aba só por clique; sem espera com "reduzir movimento" e nos atalhos do navegador (botão do meio, Ctrl+clique) (spec FR-032, SC-011): `src/components/screens/EducationScreen.tsx`; teste em `tests/links/links.test.tsx`; conferir em Chrome, Edge e Firefox que a aba não é barrada, e publicar

## Notes

- [P] = arquivos diferentes, sem dependência de tarefa incompleta.
- Um commit por tarefa, com mensagem descritiva (Princípio X).
- Nenhum texto fora de `referencias/conteudo.md` (Princípio II); nenhum link sem destino (Princípio III).
- Mudou algo de comportamento? Atualizar a spec antes do código (Princípio I).
