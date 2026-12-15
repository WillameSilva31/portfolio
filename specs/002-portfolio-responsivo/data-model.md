# Data Model: Portfólio responsivo

Não há dados novos de conteúdo; `src/content/` continua sendo a fonte. Esta feature adiciona
apenas estados de interface.

## LayoutTier (derivado do tamanho da janela)

| Valor | Condição | Uso |
|---|---|---|
| `mobile` | largura < 1024px | página única com rolagem; seções com altura de 1 tela |
| `notebook` | largura ≥ 1024px e altura ≤ 800px | telas horizontais; título 120px / 52px (FR-016) |
| `desktop` | largura ≥ 1024px e altura > 800px | telas horizontais; layout v2 (FR-016) |

Compactação por altura (independente do tier): `max-height: 700px`, com piso de fonte de 12px
no corpo e 11px em rótulos e tags (FR-004a)
(research R1). Implementado em CSS; só `mobile` × não-`mobile` é exposto ao JS (`useIsDesktop`).

## ExperienceCarouselState (somente celular)

| Campo | Tipo | Regra |
|---|---|---|
| `activeIndex` | inteiro 0..5 | card com ≥ 60% visível; começa em 0 |
| `total` | inteiro | `experiences.length` (6) |

Transições: deslizar ou tocar no pontinho `i` → `activeIndex = i`. Não volta ao início ao
sair da seção.

## ProjectCarouselState (existente, ampliado)

| Campo | Tipo | Regra |
|---|---|---|
| `perPage` | 3 \| 1 | 3 em notebook/desktop; 1 no celular |
| `page` | inteiro 0..(⌈6/perPage⌉−1) | setas desabilitadas nos extremos |
| `counter` | texto | `perPage = 3`: "1–3 de 6"; `perPage = 1`: "1 de 6" |

Mudar de tier redefine `page` para 0.
