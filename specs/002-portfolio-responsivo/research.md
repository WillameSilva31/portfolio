# Research: Portfólio responsivo sem rolagem vertical por seção

## R1. Faixas de tamanho (desktop × notebook × celular)

- **Decision**: celular `largura < 1024px` (troca de modo atual, `useIsDesktop`). A partir de
  1024px, a faixa é pela altura (spec FR-016): notebook `(min-width: 1024px) and (max-height: 800px)`;
  desktop `(min-width: 1024px) and (min-height: 801px)`. Troca seca, sem interpolação. Compactação
  extra por altura com `(max-height: 700px)` (celular baixo e notebook pequeno).
- **Rationale**: é a regra decidida na clarificação de 15/12/2026; a altura é o que causa a
  rolagem, e um ponto de troca fixo deixa os valores do título exatos e testáveis (1366×768 →
  notebook; 1440×900 e 1920×1080 → desktop; 1280×720 e 1024×768 → notebook). Manter 1024px evita
  mudar o modo de navegação e os testes atuais.
- **Alternatives considered**: faixa por largura (1024–1439 / ≥1440), rejeitada na clarificação;
  interpolação com `clamp()` (impede conferir os valores fixos); detectar dispositivo por JS.

## R2. Moldura de seção sem rolagem

- **Decision**: cada seção 02–07 é uma grade de 2 linhas, `auto` (título) + `minmax(0, 1fr)`
  (área de conteúdo), com altura exata da área disponível. O título usa os valores fixos
  (FR-010/011/012). A área de conteúdo usa `flex` com `justify-center`/`items-center` e
  `padding-bottom` igual ao espaço da paginação (desktop/notebook: 24px base + 40px pílula +
  folga de 16px = 80px). As seções deixam de ter `overflow-y-auto`; no lugar, `overflow: clip`,
  com verificação de que nada é cortado (quickstart).
- **Rationale**: o título fica sempre na mesma posição, porque não é centralizado, e o conteúdo
  centraliza no espaço que sobra (FR-014). `minmax(0,1fr)` deixa os filhos encolherem em vez de
  estourar.
- **Alternatives considered**: manter `overflow-y-auto` como rede de segurança (esconderia a
  falha que a spec proíbe); escalar a seção inteira com `transform: scale` (borra texto e quebra
  o foco).

## R3. Carrossel de Experiência no celular

- **Decision**: lista horizontal com `overflow-x: auto`, `scroll-snap-type: x mandatory`, um
  card por largura; card ativo calculado por `IntersectionObserver` (limiar 0,6). Pontinhos são
  `<button>` (alvo de toque de 24×24px com ponto visual de 8px): ativo `--color-blood` (#d31717),
  inativos cinza claro (`#cccccc`, apenas decorativo; o estado também vem de `aria-current`).
  Tocar num pontinho rola até o card. Com movimento reduzido, a rolagem é instantânea.
- **Rationale**: deslizar nativo, sem biblioteca (Princípio IV); funciona com toque, trackpad e
  teclado (setas, pela rolagem focável).
- **Alternatives considered**: carrossel com `transform` e gestos em JS (mais código e
  acessibilidade manual); biblioteca de carrossel (dependência desnecessária).
- **Nota de contraste**: o cinza dos pontinhos inativos é um componente não textual cujo estado
  também é informado pelo ponto ativo vermelho e por `aria-current`; a cor exata é a do Figma
  se houver, senão `#cccccc`.

## R4. Projetos: notebook em escala menor e celular com 1 card

- **Decision**: notebook mantém 3 cards por página; a mídia do card passa de 210px fixos para
  `clamp(120px, 22vh, 210px)`, e o espaçamento interno diminui com a altura. Celular: o mesmo
  componente com `PER_PAGE = 1` e contador "N de 6" (formato do Figma), setas mantidas.
- **Rationale**: "escala menor" vira altura flexível (FR-003), e o texto continua nítido. Um
  só componente de carrossel com quantidade por página parametrizada evita duplicação.
- **Alternatives considered**: `transform: scale(0.85)` (texto borrado, área de clique errada).

## R5. Celular: seção com altura de uma tela (opção B)

- **Decision**: no `MobileLayout`, cada `<section>` recebe `height: calc(100dvh - var(--navbar-height))`
  e `overflow: clip`; a página continua rolando, e `scroll-mt` igual à navbar mantém o título
  visível ao navegar pelo menu. Sem `scroll-snap` vertical na página (fora da spec).
- **Rationale**: atende FR-021/FR-022 sem mudar a constituição; `dvh` acompanha a barra do
  navegador móvel.
- **Alternatives considered**: `100vh` (fica maior que a tela visível no iOS); snap vertical
  (comportamento não pedido).

## R6. Tamanho mínimo de texto ao compactar

- **Decision**: a compactação reduz primeiro espaçamentos e alturas de mídia, depois o tamanho
  dos textos de corpo até no mínimo 12px; rótulos e tags até no mínimo 11px (spec FR-004a).
  Títulos de seção nunca mudam (valores fixos).
- **Rationale**: legibilidade (Princípio VI), com prioridade da regra sem rolagem (FR-003).
- **Alternatives considered**: esconder descrições (proibido por FR-004).

## R7. Fundo de bambu na Home

- **Decision**: nada a implementar; a Home já não usa o bambu (decisão de 14/12/2026 em
  `referencias/design.md`). A tarefa é só verificar (SC-004).
- **Rationale**: evitar trabalho duplicado.

## R8. Verificação de "sem rolagem"

- **Decision**: roteiro com Playwright MCP em 1440×900, 1366×768 e 390×844 (e nos 6 tamanhos
  do SC-005) que, para cada seção, confere `scrollHeight <= clientHeight` da seção e de seus
  filhos, e que nenhum retângulo de conteúdo cruza o retângulo da paginação. Detalhes no
  quickstart.md.
- **Rationale**: jsdom não calcula layout; a medição em navegador real é a única evidência
  objetiva (Princípio IX).
- **Alternatives considered**: testes de screenshot automatizados (exigiriam nova dependência
  e baseline).
