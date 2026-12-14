# Research: Portfólio Pessoal v2

**Feature**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md) | **Date**: 2026-12-14

Cada decisão segue o formato Decisão / Justificativa / Alternativas. Nenhum item do Technical
Context ficou como NEEDS CLARIFICATION.

## R1. Base do projeto: Vite + React + TypeScript

- **Decisão**: Vite (template `react-ts`), React 19, TypeScript em modo `strict`.
- **Justificativa**: escolha do autor; o Vite gera apenas arquivos estáticos (Princípio IV),
  tem servidor de desenvolvimento rápido e integra nativamente com Vitest. TypeScript tipa os
  arquivos de conteúdo, o que impede cartões sem título ou links mal formados.
- **Alternativas**: Next.js/Astro (geração estática possível, mas mais peças do que o
  necessário para uma página única); HTML/JS puro (menos dependências, mas sem tipagem do
  conteúdo nem componentes reutilizáveis).

## R2. Estilo: Tailwind CSS v4

- **Decisão**: Tailwind CSS v4 via plugin `@tailwindcss/vite`; tokens de design (cores,
  fontes, espaçamentos de `referencias/design.md`) declarados em `@theme` no `src/index.css`.
- **Justificativa**: escolha do autor; os tokens viram classes (`bg-ink`, `text-cream`,
  `text-blood`, `font-display`), mantendo as cores do Figma num único lugar. As variantes
  `motion-reduce:` e `lg:` cobrem diretamente os Princípios V e VI.
- **Alternativas**: CSS Modules (mais arquivos, tokens duplicados); styled-components
  (custo em tempo de execução).

## R3. Fontes Shojumaru e Arimo

- **Decisão**: hospedar as fontes no próprio site com `@fontsource/shojumaru` e
  `@fontsource/arimo` (só os pesos usados no Figma, subconjunto `latin`/`latin-ext`),
  `font-display: swap`.
- **Justificativa**: evita requisição a servidor de terceiros (privacidade, Princípio VIII) e
  um domínio extra na primeira carga (Princípio VII); `swap` garante que o texto aparece mesmo
  antes de a fonte carregar.
- **Alternativas**: Google Fonts por `<link>` (requisição externa e dependência de rede de
  terceiros); baixar os `.woff2` à mão (funciona, mas sem atualização e licença documentada).

## R4. Modo computador × celular (limite 1024px)

- **Decisão**: um hook `useIsDesktop()` baseado em `matchMedia('(min-width: 1024px)')`
  decide a navegação; o layout usa o breakpoint `lg` do Tailwind (1024px), o mesmo valor.
- **Justificativa**: o comportamento (paginação, teclado, animação) muda com o modo, não só o
  visual; um único limite em CSS e JS evita estados inconsistentes em 1023/1024px.
- **Alternativas**: detectar dispositivo por user agent (frágil, não reage a redimensionar).

## R5. Navegação horizontal no computador

- **Decisão**: as sete telas ficam num "trilho" com `display: flex` e largura de 700%; a tela
  atual é exibida com `transform: translateX(-N × 100%)` e transição de ~500 ms
  (instantânea com `prefers-reduced-motion`). Cada tela tem altura fixa (janela menos menu e
  paginação) e `overflow-y: auto`, então só ela rola na vertical. O `body` fica com
  `overflow: hidden` apenas no modo computador. As telas fora da vista recebem `inert` para não
  receberem foco nem leitura por leitor de tela.
- **Justificativa**: `transform` é animado pela GPU e não gera barra de rolagem horizontal
  (Princípio V); `inert` mantém a ordem de Tab restrita à tela visível (Princípio VI).
- **Alternativas**: `scroll-snap` horizontal (expõe barra horizontal e gesto de arrastar,
  proibido no celular e difícil de controlar pelo teclado); biblioteca de carrossel/slider
  (dependência desnecessária).

## R6. Endereço da página (hash) e histórico

- **Decisão**: identificadores `#home`, `#sobre`, `#experiencia`, `#projetos`,
  `#habilidades`, `#formacao`, `#contato`. No computador, trocar de tela faz
  `history.pushState` com o novo hash; `popstate`/`hashchange` atualizam a tela atual
  ("Voltar"/"Avançar"). No celular, os mesmos ids existem nas seções, e o navegador rola até
  elas nativamente; o menu usa `scrollIntoView` e `history.replaceState`.
- **Justificativa**: atende FR-014 sem roteador e sem configuração de servidor (hash nunca
  chega ao servidor, então não precisa de regra de redirecionamento na Netlify).
- **Alternativas**: React Router (dependência para 7 âncoras); rotas com caminho `/projetos`
  (exigiria regra de reescrita no servidor).

## R7. Setas do teclado

- **Decisão**: um único ouvinte de `keydown` no `window`, ativo só no modo computador, que
  ignora o evento quando há tecla modificadora ou o foco está em `input`, `textarea`,
  `select` ou elemento `contenteditable`.
- **Justificativa**: cobre FR-012 e o caso-limite "setas no formulário".
- **Alternativas**: atalhos por elemento (não funcionam quando o foco está no `body`).

## R8. Seção atual no celular

- **Decisão**: `IntersectionObserver` sobre as sete seções; a de maior área visível é a
  "tela atual" e fica destacada no menu recolhível.
- **Justificativa**: atende FR-022 sem ouvir `scroll` a cada quadro (desempenho).
- **Alternativas**: cálculo manual em `scroll` (mais código, mais trabalho por quadro).

## R9. Carrossel de projetos

- **Decisão**: componente próprio. No computador, os seis cartões ficam num trilho com
  `transform: translateX` em passos de três cartões (página 0 ou 1), transição suave
  (~450 ms, instantânea com movimento reduzido). Os cartões usam CSS Grid com
  `grid-template-rows: subgrid` (linhas: imagem, origem, título, descrição, tags, link), o que
  alinha título, descrição, tags e link entre cartões lado a lado (FR-043). Setas são
  `<button>` com `disabled` real e `aria-label`; o contador usa `aria-live="polite"`. Cartões
  fora da vista recebem `inert`. No celular, o mesmo componente renderiza uma lista vertical
  sem setas nem contador.
- **Justificativa**: só dois estados; uma biblioteca (Swiper, Embla) seria peso sem ganho.
  `subgrid` resolve o alinhamento sem medir alturas por JavaScript.
- **Alternativas**: Embla/Swiper (dependência); igualar alturas com JS (frágil ao redimensionar).

## R10. Formulário com EmailJS

- **Decisão**: `@emailjs/browser`, chamada `emailjs.send(serviceId, templateId,
  { name, email, message }, { publicKey })`, isolada em `src/services/sendContactMessage.ts`.
  IDs lidos de `import.meta.env.VITE_EMAILJS_*`, validados na inicialização do serviço (se
  faltarem, o envio falha com o estado de erro, sem quebrar a página). Máquina de estados
  `idle → sending → success | error`; `sending` desabilita o botão e ignora novos envios
  (FR-054). Validação própria (campos obrigatórios após `trim`, e-mail com formato
  `local@dominio.tld`) exibida junto aos campos com `aria-invalid` e `aria-describedby`;
  resultado num `role="status"` (sucesso) ou `role="alert"` (erro). Proteção contra spam por
  campo "isca" oculto (honeypot): se preenchido, o envio é descartado e simula sucesso, e o
  limite de taxa do próprio EmailJS fica ativo.
- **Justificativa**: escolha do autor; atende "chegar de verdade no e-mail" sem backend
  (Princípio IV). A chave do EmailJS é **pública por definição** (vai no código do navegador);
  ainda assim fica fora do repositório, em variáveis de ambiente (Princípio VIII), e o
  painel do EmailJS deve restringir os domínios permitidos ao do site.
- **Alternativas**: Netlify Forms (prende o formulário à Netlify e exige HTML estático
  detectável); Formspree (outro serviço externo, sem vantagem sobre o template já pronto);
  função serverless própria (backend próprio, proibido pelo Princípio IV).

## R11. Animação de entrada (adaptação de `samurai-intro.js`)

- **Decisão**: portar `referencias/intro/samurai-intro.js` para `src/intro/playSamuraiIntro.ts`
  como função `playSamuraiIntro({ onTextReveal, onDone })` que devolve uma função de limpeza,
  preservando a coreografia, os tempos (≈4,5 s até o pouso) e o palco de referência
  1440×900. Ajustes em relação à referência:
  - remover o elemento `flash` branco (Princípio: sem fundo branco/piscada, FR-062);
  - usar só `p1`–`p6` (as versões `claro` não são copiadas para o projeto, FR-061);
  - pré-carregar os seis sprites antes de iniciar; a tela preta é aplicada desde o
    primeiro quadro por um estilo inline no `index.html`, removido ao final, garantindo que
    nunca aparece fundo branco;
  - posição final calculada a partir do canto inferior direito da Home (espelho do botão
    "Ver projetos"), em vez de coordenadas fixas;
  - `localStorage` com a chave `samuraiIntroVista` registra a visita **ao iniciar** a
    animação; `?intro` força a repetição; `?t=` (congelar) só existe em desenvolvimento.
  - Ao terminar, o sobreposto é removido e o componente `BreathingSamurai` (sprite final,
    com animação CSS de "respiração" de escala ~1–1,02 em ~4 s, desligada com movimento
    reduzido) assume a mesma posição.
- **Regra de decisão** (`shouldPlayIntro`): toca somente se modo computador **e** hash vazio ou
  `#home` **e** sem `prefers-reduced-motion` **e** (sem registro no `localStorage` **ou**
  `?intro` presente). Caso contrário, a Home aparece direto com o samurai parado.
- **Acessibilidade**: o sobreposto é `aria-hidden` e `pointer-events: none`; o conteúdo da Home
  está no DOM desde o início (textos com `opacity: 0` → `1` em sequência, sem `display:none`),
  então menu, Tab e leitores de tela funcionam durante a animação (FR-065).
- **Justificativa**: pedido do autor (adaptar em vez de recriar); a referência já foi ajustada
  visualmente no palco do Figma.
- **Alternativas**: Lottie/GSAP (dependência pesada para uma sequência curta); recriar com CSS
  keyframes (perderia o ajuste fino já feito).

## R12. Imagens

- **Decisão**: baixar uma vez `Pouso.PNG`, `Uaifood.webp` e `WriteIm.webp` do site atual,
  converter para WebP em duas larguras (ex.: 480 e 960px) e guardar em `src/assets/projects/`;
  recortar `referencias/foto.jpg` (rosto e ombros) em WebP quadrado 2× do tamanho exibido.
  A conversão é feita uma vez em desenvolvimento com `npx sharp-cli` (não entra no
  `package.json`). Imagens fora da primeira tela usam `loading="lazy"` e `decoding="async"`,
  com `width`/`height` definidos para não deslocar o layout. Os sprites PNG (~10 KB cada)
  são mantidos como estão e pré-carregados só quando a animação vai tocar.
- **Justificativa**: Princípio VII; não depender do site antigo, que pode sair do ar.
- **Alternativas**: `vite-imagetools` (dependência de build para três imagens); usar as URLs do
  site antigo (dependência externa e sem controle de tamanho).

## R13. Conteúdo tipado

- **Decisão**: `src/content/*.ts` com tipos em `src/content/types.ts` (ver
  [data-model.md](./data-model.md)); componentes só recebem dados por props. Um teste
  automatizado lê `referencias/conteudo.md` e falha se algum texto dos arquivos de conteúdo
  não existir nele (proteção contra texto inventado, Princípio II).
- **Justificativa**: Princípio X (conteúdo separado da apresentação) e verificação objetiva do
  SC-001.
- **Alternativas**: importar o Markdown e analisar em tempo de execução (frágil e mais peso no
  site); JSON (sem tipos nem comentários).

## R14. Link "Código deste portfólio"

- **Decisão**: `site.sourceRepoUrl: string | null` em `src/content/site.ts`, hoje `null`;
  o rodapé só renderiza o link quando o valor não é nulo.
- **Justificativa**: FR-033 pendente; Princípio III (não exibir link que não funciona).

## R15. Testes

- **Decisão**: Vitest + jsdom + `@testing-library/react`, `@testing-library/user-event` e
  `@testing-library/jest-dom`; `@emailjs/browser` simulado com `vi.mock`. `matchMedia`,
  `IntersectionObserver` e `localStorage` simulados em `tests/setup.ts`. Verificações que
  dependem de layout real (sem rolagem horizontal, alinhamento dos cartões, animação
  quadro a quadro, contraste) ficam no roteiro manual do [quickstart.md](./quickstart.md),
  incluindo um teste de envio real e a auditoria de acessibilidade do Lighthouse.
- **Justificativa**: escolha do autor; jsdom não calcula layout, então esses critérios são
  manuais com passos objetivos.
- **Alternativas**: Playwright para larguras e overflow (mais uma dependência e navegadores
  baixados; pode ser adicionado depois se o roteiro manual se mostrar insuficiente).

## R16. Deploy na Netlify

- **Decisão**: `netlify.toml` com `command = "npm run build"`, `publish = "dist"` e versão do
  Node fixada; as três variáveis `VITE_EMAILJS_*` cadastradas no painel da Netlify (o Vite as
  embute no build, então precisam existir **antes** do build). Cabeçalhos de cache longo para
  `/assets/*` (arquivos com hash no nome).
- **Justificativa**: escolha do autor; hospedagem estática gratuita com deploy por push.
- **Alternativas**: GitHub Pages (sem variáveis de ambiente no build sem Actions); Vercel
  (equivalente, sem vantagem aqui).
