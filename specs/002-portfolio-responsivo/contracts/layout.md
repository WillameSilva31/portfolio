# Contrato de layout por tamanho

Valores marcados **fixo** seguem a spec à risca; os demais são alturas flexíveis (spec FR-003)
e podem diminuir até a seção caber.

## Moldura das seções 02–07

| Item | Desktop (≥1024 e altura >800) | Notebook (≥1024 e altura ≤800) | Celular (<1024) |
|---|---|---|---|
| Navbar | 72px | 72px | 64px, marca + hambúrguer (**fixo**: sem links) |
| Margem lateral do título | 160px (v2) | **120px fixo** | **24px fixo** |
| Título abaixo da navbar | posição v2 (48px) | **24px fixo** | **24px fixo** |
| Fonte do título | 52px | **52px fixo** | **26px fixo** |
| Área de conteúdo | centralizada H e V | centralizada H e V | centralizada H e V (exceto Formação: topo) |
| Reserva da paginação | 80px embaixo | 80px embaixo | nenhuma (não há paginação) |
| Rolagem dentro da seção | proibida | proibida | proibida (a página rola) |

Invariantes:

1. A posição (x, y) do título é idêntica em todas as seções 02–07 do mesmo tier.
2. Nenhum retângulo de conteúdo cruza o retângulo da paginação (desktop/notebook) nem a base
   da seção (celular).
3. `scrollHeight ≤ clientHeight` em cada seção e em cada descendente com overflow, exceto o
   trilho horizontal do carrossel de Experiência no celular.
4. Nenhum texto de corpo fica abaixo de 12px, e nenhum rótulo ou tag abaixo de 11px (FR-004a).

## Por seção

| Seção | Desktop/Notebook | Celular |
|---|---|---|
| Home | sem bambu; samurai atual | sem bambu; hero ~32px; sem samurai |
| Sobre | foto à esquerda + texto, conjunto centralizado | título, foto ~150px centralizada, texto |
| Experiência | grade 3 colunas | carrossel 1 card + 6 pontinhos (ativo #d31717, demais cinza claro) |
| Projetos | carrossel 3 cards, setas + "1–3 de 6" | carrossel 1 card, setas + "1 de 6" |
| Habilidades | 3 colunas + "Como trabalho" | 2 colunas, tags menores + "Como trabalho" centralizado |
| Formação | 2 colunas (como hoje) | MBA, Bacharelado, Certificados empilhados, **24px fixo** entre eles, no topo; certificados com altura do conteúdo; sem "Para ver todos os certificados…" |
| Contato | texto + contatos à esquerda, formulário à direita | formulário, texto, contatos, rodapé (compactos) |

## Acessibilidade dos pontinhos (Experiência, celular)

- Grupo com rótulo (`uiText`), um `<button>` por experiência, rótulo "Experiência N de 6".
- O ativo tem `aria-current="true"`.
- Alvo de toque ≥ 24×24px.
