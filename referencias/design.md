# Design v2: resumo do Figma

Lido em 14/12/2026 do arquivo https://www.figma.com/design/XgcV7iYxH5Woe0OzNp2Z5T/ (página
"Portfólio · atual × proposta v2"), **somente leitura**. Frames usados: `v2 · 00 · Intro` a
`v2 · 07 · Contato`, `Componentes v2` e `Carrossel de projetos`. Os frames sem o prefixo
`v2` são a versão atual e **não** devem ser seguidos.

Os textos vêm de `referencias/conteudo.md`, que prevalece em qualquer divergência (ver
"Divergências" no fim).

## Palco

- Todos os frames têm **1440 × 900** (computador). **Não há frames de celular**; o layout
  móvel é derivado (ver "Celular").
- Estrutura de cada tela: Navbar (72px) + Conteúdo (828px) + Paginação flutuante.
- Margem lateral do conteúdo: **160px**; margem lateral da navbar: **80px**.
- Telas Sobre a Contato: bloco de conteúdo (título incluído) centralizado na horizontal em
  qualquer largura; o texto interno segue alinhado à esquerda (spec FR-008). A Home não muda.
- Conteúdo das telas internas: padding **48px** em cima e **70px** embaixo.
- Experiência a Contato: título sempre a 48px do topo da área de conteúdo e **32px** até o
  conteúdo; sem centralização vertical (spec FR-009). Sobre e Home não mudam.

## Cores (variáveis do Figma)

| Variável | Valor | Uso |
|---|---|---|
| `cor/primária` | `#333333` | navbar, botões primários, títulos, cards escuros, fundo de Habilidades |
| `cor/secundária` | `#fffdd0` | fundo das telas (creme), texto sobre escuro |
| `cor/destaque` | `#d31717` | botão Contato, item ativo do menu, empresa/instituição, origem do projeto |
| `cor/texto-suave` | `#3b3b3b` | parágrafos, períodos, contador |
| `cor/branco` | `#ffffff` | campos do formulário, títulos dos cards de Formação |

Outras cores usadas: fundo da imagem de projeto `#edebd9`; fundo do formulário `#fffff2`;
borda dos campos `#999999`; tela preta da intro `#0a0a0a`.

## Tipografia

Fontes: **Shojumaru Regular** (títulos e marca) e **Arimo** Regular/Bold (todo o resto).
Valores efetivamente usados nos frames (prevalecem sobre a lista de estilos de texto do
arquivo, que está desatualizada):

| Papel | Fonte | Tamanho | Altura de linha |
|---|---|---|---|
| Título da Home | Shojumaru 56 | 56px | 115% |
| Título de seção | Shojumaru 52 | 52px | auto (~69px) |
| Marca "Willame Silva" | Shojumaru 22 | 22px | auto |
| Link do menu | Arimo Bold | 15px | 140% |
| Botão | Arimo Bold | 17px | auto |
| Subtítulo da Home | Arimo Regular | 20px | 140% |
| Linha de apoio da Home | Arimo Regular | 15px | 140% |
| Parágrafo (Sobre) | Arimo Regular | 18px | 160% |
| Texto de contato (chamada) | Arimo Regular | 18px | 155% |
| Cargo / grupo de habilidade | Arimo Bold | 20px | auto |
| Título de card de projeto | Arimo Bold | 22px | auto |
| Curso (Formação) | Arimo Bold | 22px | auto |
| Empresa / instituição | Arimo Bold | 15px | 140% |
| Descrição de experiência | Arimo Regular | 15px | 150% |
| Descrição de projeto | Arimo Regular | 15px | 155% |
| Período | Arimo Regular | 14–15px | 140% |
| Origem do projeto | Arimo Bold | 13px | auto |
| Tag | Arimo Regular | 13px | auto |
| Certificado | Arimo Regular | 16px | 150% |
| "Como trabalho" (texto) | Arimo Regular | 17px | 160%, opacidade 90% |
| Paginação ("04 / 07 Projetos") | Arimo Bold | 14px | auto |
| Rótulo de campo | Arimo Bold | 15px | 140% |
| Placeholder | Arimo Regular | 15px | 140% |
| Rodapé | Arimo Regular | 13px | auto, opacidade 80% |

Letter-spacing 0 em tudo; sem caixa alta forçada.

## Componentes

### Navbar (72px, fundo `#333333`)
- Padding horizontal 80px; marca à esquerda, links à direita com **gap 36px**.
- Links: Sobre, Experiência, Projetos, Habilidades, Formação (cor `#fffdd0`; ativo no Figma
  em `#d31717`, **no código em `#ff7070`** por contraste — ver "Divergências") + botão **Contato** (fundo `#d31717`, texto `#fffdd0`, padding 12/24, raio 5,
  113×44).
- A marca "Willame Silva" não é link visual destacado; leva à Home.
- Variantes no Figma: `Página=Home|Sobre|Experiência|Projetos|Habilidades|Formação|Contato`.
  Na variante Contato nenhum link de texto fica vermelho (o botão já é vermelho sempre).

### Botões
- **Primário**: fundo `#333333`, texto `#fffdd0` Arimo Bold 17, padding 12/24, raio 5, 44px de
  altura ("Ver projetos", "Enviar mensagem" com largura total do formulário).
- **Secundário**: sem fundo, borda 2px `#333333`, texto `#333333`, padding 12/24, raio 5, 48px
  de altura ("Baixar currículo").
- Gap entre os botões da Home: 16px.

### Paginação flutuante
- Pílula `#333333`, raio 30, altura 40, padding 10/20, gap 20, centralizada, a **24px** da
  base da tela (y = 836 num frame de 900).
- Seta anterior (chevron 6×12, traço 2,5px `#fffdd0`) · texto "NN / 07 Nome" · seta próxima.
- Oculta durante a animação de entrada; surge com fade de 500 ms ao fim dela (spec FR-067).

### Tag
- Borda 1px, raio 4, padding 5/10, Arimo Regular 13; gap 8px entre tags (quebra em linhas
  com 8px).
- Sobre creme: borda e texto `#333333`. Sobre escuro (Habilidades): borda e texto `#fffdd0`.

### Item de experiência
- Coluna de **357px**; grade de 3 colunas com **gap 24px** (2 linhas, gap vertical 16px).
- Borda **só em cima**: 1px `#333333` a 20%; padding-top 20px; gap interno 8px.
- Ordem: Período (14px) → Cargo (Bold 20) → Empresa · contexto (Bold 15 vermelho) →
  Descrição (15px/150%) → Tags. Gap 10px entre cargo, empresa, descrição e tags.

### Card de projeto
- **357 × 544**, fundo `#fffdd0`, raio **12**, sombra `0 10px 30px rgba(0,0,0,.18)`.
- Imagem: 357 × **210**. Projetos internos e Tutela F.C: fundo `#333333` com rótulo
  centralizado Arimo Bold 14 `#fffdd0` a 80%. Com imagem: fundo `#edebd9`, imagem em modo
  "fit" (contida, sem corte).
- Conteúdo: padding 22/24/24/24, gap 12: Origem (Bold 13 vermelho) → Título (Bold 22) →
  Descrição (15px/155%) → Tags → Link (Arimo Bold 15 `#333333`, "Ver site" /
  "Código no GitHub").
- No Figma, título, descrição e tags têm alturas reservadas (50/92/62px) para alinhar entre
  cards; no código o alinhamento é feito por subgrid.

### Carrossel (tela Projetos)
- Cabeçalho: título à esquerda; à direita, contador "1–3 de 6" (Arimo Bold 15 `#3b3b3b`) +
  setas circulares 47×47 (raio 24, gap 12).
  - Seta habilitada: fundo `#333333`, chevron `#fffdd0`.
  - Seta desabilitada: sem fundo, borda 1,5px `#333333`, opacidade 40%.
- Janela 1120px com 3 cards (357 + 24 + 357 + 24 + 357 = 1119); gap entre cabeçalho e
  janela 28px; padding da janela 10px em cima e 40px embaixo (espaço para a sombra).
- Componente `Carrossel de projetos` com variantes `Página=1` (cards 1–3) e `Página=2`
  (cards 4–6, deslocamento −1143px = 3 × 381).

### Formulário (tela Contato)
- Cartão 520 × 445, fundo `#fffff2`, raio 16, sombra `0 10px 30px rgba(0,0,0,.12)`,
  padding 32, gap 16.
- Campo: rótulo (Bold 15) + entrada com gap 6; entrada fundo `#ffffff`, borda 1px `#999999`,
  raio 6, padding 12, altura 44 (mensagem: 120).
- Placeholder `#3b3b3b` a **75%** (Figma: 55%; ajustado por contraste, ver "Divergências").
- Botão "Enviar mensagem" primário com largura total (456px).

### Cards de Formação
- Fundo `#333333`, raio 5, padding 28, gap 6 (certificados: gap 12).
- Sombra "dura" em duas camadas: `0 10px 0 #1a1a1a` e `0 11px 0 4px #000`.
- Curso/título em **`#ffffff`** Bold 22; instituição Bold 15 vermelho; período Regular 15 creme.
- Certificados: lista com "•", Arimo Regular 16/150% creme.
- O card "Certificados em destaque" é o botão da pasta de certificados (spec FR-032):
  mouse por cima → o card sobe um pouco e a sombra dura (base escura) aparece mais;
  pressionado → o card afunda na base e volta ao soltar; a pasta abre 1 s depois de soltar.
  Com movimento reduzido, sem deslocamento e sem espera. Os cards de formação não têm esses
  estados.

## Telas

### 00 · Intro (animação, só computador)
Mesma composição da Home (o fundo de bambu do Figma não é usado), com camadas: dois blocos pretos
`#0a0a0a` (metades superior e inferior separadas pela diagonal do corte), feixe branco (traço
6px com brilho), seis poses do samurai 600×500 centradas (x 420, y 200) e a pose final no
canto. Os textos e a paginação começam com opacidade 0. A coreografia e os tempos estão em
`referencias/intro/samurai-intro.js`.

### 01 · Home (fundo `#fffdd0`)
- ~~Fundo de bambu~~ (existe no Figma, a 18%, com ideogramas): **fora do escopo** por decisão
  do autor (14/12/2026). A Home usa só o fundo creme.
- Bloco de texto alinhado à esquerda (x 160), centralizado na vertical, gap 24:
  linha de apoio (y≈192) → título 56px (largura ~1026) → subtítulo 20px (largura 720) →
  botões.
- Samurai parado no canto: caixa **316 × 264** em x 1032–1348, y 507–771 (relativo ao
  frame 1440×900), ou seja, ~92px da borda direita e ~129px da base.
- Botão "Ver projetos" em x 160, y 620–664.

### 02 · Sobre
- Linha horizontal centralizada na vertical, gap **80px**: foto circular **400×400** com
  sombra `0 20px 40px rgba(0,0,0,.30)` + coluna de texto (643px, gap 20): título 52px +
  dois parágrafos 18px/160%.

### 03 · Experiência
- Título + grade 3×2 de itens de experiência (ver componente), gap 24 entre título e grade.

### 04 · Projetos
- Ver "Carrossel".

### 05 · Habilidades (fundo **`#333333`**)
- Título 52px creme; grade 3×2 de grupos (colunas de 346px, gap 40 horizontal e vertical);
  cada grupo: nome Bold 20 creme + tags claras (gap 14).
- Bloco "Como trabalho": padding-top 16, gap 14; título Bold 20, texto 17px/160% creme a 90%,
  largura 820px.
- A navbar e a paginação continuam `#333333` (a navbar se funde com o fundo).

### 06 · Formação
- Título "Formação e certificados" 52px; duas colunas com gap **64px**:
  esquerda 498px (dois cards de formação, gap 28); direita 558px (card "Certificados em
  destaque" (clicável) + indicação "Para ver todos os certificados, basta clicar aqui ↑" em
  Arimo Bold 15 `#333333`, gap 20; o texto aponta para o card e não é um link separado).

### 07 · Contato
- Título "Vamos conversar?" 52px; duas colunas com gap **80px** (520 + 520):
  - Esquerda (gap 20): texto 18px/155% → lista de contatos (gap 10; rótulo em **Bold** +
    valor em Regular, 17px/140%, `#333333`) → espaço → rodapé 13px a 80%.
  - Direita: formulário centralizado na vertical.
- Valores exibidos: `willamesilvaop@gmail.com`, `(98) 98222-1376`,
  `linkedin.com/in/willamesilvadev`, `github.com/WillameSilva31`.

## Celular (derivado, não existe no Figma; aprovado pelo autor em 14/12/2026)

- Abaixo de 1024px: seções empilhadas, mesmas cores, fontes e componentes.
- Navbar 64px com a marca e um botão de menu; o menu abre um painel `#333333` com os sete
  itens (Contato mantém o estilo de botão vermelho).
- Margem lateral 20px (até 640px) e 40px (640–1023px); títulos de seção 36px, título da Home
  36–44px (abaixo de ~430px o título da Home reduz até 28px para a palavra "Desenvolvedor"
  caber sem rolagem horizontal).
- Grades de experiência, habilidades e formação viram 1 coluna (2 colunas a partir de 640px
  quando couber); Sobre empilha foto (240px) e texto; Contato empilha texto e formulário.
- Cards de projeto em coluna única, largura total até 420px, centralizados.
- Samurai parado, pequeno (~140px de largura), no canto inferior direito da seção Home, sem
  sobrepor texto nem botões.

## Recursos visuais (na implementação)

| Recurso | Origem | Observação |
|---|---|---|
| Samurai parado | sprite `referencias/intro/sprites/p6.png` | pose final da referência; nada é exportado do Figma |
| Foto | `referencias/foto.jpg` | recorte circular no rosto e ombros |
| Imagens de projetos | site atual (`Pouso.PNG`, `Uaifood.webp`, `WriteIm.webp`) | iguais às do Figma (800×509/560) |

## Divergências e decisões (aprovadas pelo autor em 14/12/2026)

1. **Textos do frame Intro** ("…que leva IA para problemas…", "Construo sistemas web de ponta
   a ponta…") são antigos. **Usar apenas a v2** (`conteudo.md`): a intro revela os mesmos
   textos da Home.
2. **Lista de estilos de texto** do arquivo (ex.: link do menu em Shojumaru 17, título de card
   26px) não corresponde ao que os frames usam. **Valem os frames** (tabela acima).
3. **Contato como tela atual**: o Figma não define. **Decisão**: sublinhado vermelho
   `#ff7070` de 2px abaixo do botão Contato + `aria-current="page"`.
4. **Contraste** (WCAG AA): `#d31717` sobre `#333333` dá ~2,4:1. **Decisão**: todo texto ou
   indicador vermelho sobre fundo `#333333` usa **`#ff7070`** (~4,7:1) — link ativo do menu,
   instituição nos cards de Formação, item ativo do menu recolhível, sublinhado do Contato.
   Sobre creme continua `#d31717`.
5. **Placeholder**: `#3b3b3b` a 55% sobre branco dá ~3,1:1. **Decisão**: 75% (~5:1).

Token adicional: `blood-on-dark = #ff7070` (vermelho para uso sobre `#333333`; mesmo nome
no código).
6. **Fundo de bambu**: fora do escopo (decisão do autor, 14/12/2026).
7. **LinkedIn**: exibido e linkado em minúsculas, `linkedin.com/in/willamesilvadev`.
