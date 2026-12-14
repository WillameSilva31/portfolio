# Contrato: navegação, endereço e teclado

Atende FR-010 a FR-022, FR-030 e a US1.

## Identificadores (hash)

| Nº | Tela | Hash | Rótulo da paginação |
|---|---|---|---|
| 01 | Home | `#home` | `01 / 07 Home` |
| 02 | Sobre | `#sobre` | `02 / 07 Sobre` |
| 03 | Experiência | `#experiencia` | `03 / 07 Experiência` |
| 04 | Projetos | `#projetos` | `04 / 07 Projetos` |
| 05 | Habilidades | `#habilidades` | `05 / 07 Habilidades` |
| 06 | Formação | `#formacao` | `06 / 07 Formação` |
| 07 | Contato | `#contato` | `07 / 07 Contato` |

Hash ausente ou desconhecido → Home (o hash desconhecido é substituído por `#home` com
`replaceState`).

## Modo computador (≥ 1024px)

| Entrada | Efeito |
|---|---|
| Clique num item do menu / na marca | `goTo(i)`; `pushState('#id')`; trilho desliza |
| Paginação "anterior"/"próxima" | `goTo(i ∓ 1)`; desabilitada nas pontas (`disabled` + `aria-disabled`) |
| `ArrowLeft` / `ArrowRight` | `goTo(i ∓ 1)`, exceto com Ctrl/Alt/Meta/Shift ou foco em `input`, `textarea`, `select`, `[contenteditable]` |
| "Voltar"/"Avançar" do navegador | `popstate` → tela do hash, sem novo `pushState` |
| Abrir URL com hash | abre direto na tela (sem animação de deslizamento) |
| "Ver projetos" | `goTo(3)` |

- Trilho: `transform: translateX(-i × 100%)`, transição ~500 ms `ease-in-out`; com
  `prefers-reduced-motion: reduce`, sem transição.
- Cliques rápidos: o último destino vence; a transição recomeça a partir da posição atual.
- Telas fora da vista: atributo `inert` (sem foco, sem leitura).
- Ao trocar de tela, o foco vai para o título (`h2`, `tabIndex=-1`) da nova tela quando a
  troca veio do menu, da paginação ou do teclado; e um `aria-live="polite"` anuncia
  "NN / 07 Nome".
- Menu: item da tela atual com `aria-current="page"` e texto em `#ff7070` (ajuste A1); quando
  a tela atual é Contato, o botão Contato ganha sublinhado vermelho `#ff7070` de 2px abaixo
  dele (ajuste A3).
- Cada tela: altura `100dvh − 72px`, `overflow-y: auto`; a paginação flutua 24px acima da
  base e o conteúdo tem espaço inferior para não ficar coberto.

## Modo celular (< 1024px)

| Entrada | Efeito |
|---|---|
| Botão do menu | abre painel; `aria-expanded="true"`; foco no primeiro item |
| Item do menu | fecha o painel; `scrollIntoView({ behavior: 'smooth' })` (instantâneo com movimento reduzido); `replaceState('#id')` |
| `Esc` / botão fechar | fecha; foco volta ao botão do menu |
| Rolagem | `IntersectionObserver` marca a seção com mais área visível como atual (`aria-current`) |
| Abrir URL com hash | o navegador rola até a seção (comportamento nativo) |
| "Ver projetos" | rola até `#projetos` |

- Sem paginação, sem setas, sem gesto horizontal; `overflow-x: hidden` no nível das seções
  (nunca esconder conteúdo: elementos largos devem caber em 360px).
- O menu fixo no topo não cobre o título da seção ao rolar (`scroll-margin-top` = altura da
  navbar).

## Troca de modo (redimensionar)

O índice atual é preservado: ao passar para celular, a página rola até a seção atual; ao
passar para computador, o trilho mostra a seção que estava mais visível.

## Textos de interface

Aprovados em 14/12/2026 e registrados em `referencias/conteudo.md` ("Textos de interface"):
"Abrir menu", "Fechar menu", "Tela anterior", "Próxima tela", "Projetos anteriores",
"Próximos projetos", "(abre em nova aba)".
