# Quickstart: verificar o portfólio responsivo

## Pré-requisitos

- Node ≥ 22; `npm install`
- Playwright MCP disponível (para medir layout em navegador real)

## Comandos

```bash
npm run lint
npm test          # comportamento: moldura, carrosséis, pontinhos, ordem do Contato
npm run build
npm run dev       # http://localhost:5173
```

## Cenário 1: sem rolagem nos tamanhos de referência (SC-001)

Para cada tamanho, 1440×900, 1366×768 e 390×844:

1. Redimensionar a janela e abrir o site (pular a Intro).
2. Visitar as 7 seções (paginação no desktop/notebook; rolagem/menu no celular).
3. Em cada seção, avaliar no console:
   - `section.scrollHeight <= section.clientHeight` → esperado `true`;
   - nenhum descendente com `scrollHeight > clientHeight` e overflow oculto, exceto o trilho
     do carrossel de Experiência;
   - desktop/notebook: o `getBoundingClientRect()` de cada filho da área de conteúdo termina
     acima do topo da `[data-testid="pagination"]`.

Esperado: 21/21 combinações sem rolagem, sem corte e sem sobreposição.

## Cenário 2: título na mesma posição (SC-002)

Em cada tamanho, anotar `getBoundingClientRect()` de `[data-screen-title]` nas seções 02–07.

Esperado: notebook `left = 120`, `top = navbar + 24`, `font-size = 52px`; celular `left = 24`,
`top = início da seção + 24`, `font-size = 26px`; diferença de 0px entre seções.

## Cenário 3: Experiência no celular (SC-003)

Em 390×844, deslizar o card até o fim e tocar em cada pontinho.

Esperado: as 6 experiências aparecem; o pontinho ativo fica vermelho (#d31717) e acompanha o
card; com "reduzir movimento", a troca é instantânea.

## Cenário 4: Home e fidelidade (SC-004, SC-006)

Esperado: a Home não tem bambu em nenhum tamanho; no celular, hero ~32px e sem samurai.
Comparar capturas das 7 seções com os frames do Figma "Notebook · 1366×768" (em 1366×768),
"Celular · 390×844" (em 390×844) e v2 (em 1440×900): cores, fontes e componentes coincidem,
salvo as alturas flexíveis reduzidas (FR-003).

## Cenário 5: tamanhos intermediários (SC-005)

Repetir o cenário 1 em 360×640, 414×896, 768×1024, 1024×768, 1280×720 e 1920×1080.

Esperado: nenhuma rolagem dentro das seções e nenhuma rolagem horizontal. Faixa do título
(FR-016): 1024×768 e 1280×720 usam notebook (120px / 52px); 1920×1080 usa desktop v2.

## Cenário 6: piso de fonte (FR-004a)

Em 1366×650 e 360×640, ler `getComputedStyle(el).fontSize` dos textos de corpo, rótulos e tags.

Esperado: corpo ≥ 12px; rótulos e tags ≥ 11px.

## Resultado da verificação (2026-12-15, Playwright, Chromium)

Medição em navegador real: para cada seção, o conteúdo da área de conteúdo termina acima da
paginação (computador) ou da base da seção (celular), nenhuma caixa com corte tem conteúdo
escondido e nenhum elemento passa das laterais da seção.

| Tamanho | Faixa | Sem rolagem / sem corte (7 seções) | Título (x/y/fonte) | Menor fonte (corpo / tag) |
|---|---|---|---|---|
| 1440×900 | desktop | ✅ 7/7 | 160/48/52px | 13 / 13 |
| 1366×768 | notebook | ✅ 7/7 | 120/24/52px | 12,3 / 12,3 |
| 390×844 | celular | ✅ 7/7 | 24/24/26px | 12 / 11 |
| 1366×650 | notebook | ✅ 7/7 | 120/24/52px | 12 / 11 |
| 360×640 | celular | ✅ 7/7 | 24/24/26px | 12 / 11 |
| 414×896 | celular | ✅ 7/7 | 24/24/26px | 12 / 11 |
| 768×1024 | celular | ✅ 7/7 | 24/24/26px | 12 / 11 |
| 1024×768 | notebook | ✅ 7/7 | 120/24/52px | 12,3 / 12,3 |
| 1280×720 | notebook | ✅ 7/7 | 120/24/52px | 12 / 11,5 |
| 1024×900 | desktop | ✅ 7/7 | 64/48/52px | 13 / 13 |
| 1920×1080 | desktop | ✅ 7/7 | 160/48/52px | 13 / 13 |

- Sem rolagem horizontal em nenhum tamanho.
- Experiência no celular: 6 pontinhos; tocar no 4º ativa a 4ª experiência; deslizar até o fim
  ativa a 6ª; ativo #d31717, demais #cccccc; alvo de 24×24px.
- Projetos: notebook com 3 cards e "1–3 de 6"; celular com 1 card e "1 de 6".
- Home sem bambu em todos os tamanhos (não há imagem de bambu no código).
- Comparação com os frames do Figma: feita por capturas das telas, sem acesso ao arquivo do
  Figma nesta sessão; cores, fontes e componentes são os do v2. **Pendente**: conferência
  lado a lado com os frames "Notebook · 1366×768" e "Celular · 390×844" pelo autor.
