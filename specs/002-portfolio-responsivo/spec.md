# Feature Specification: Portfólio responsivo sem rolagem vertical por seção

**Feature Branch**: `002-portfolio-responsivo`

**Created**: 2026-12-15

**Status**: Draft

**Input**: User description: "Tornar o portfólio responsivo para notebook e celular, seguindo o layout aprovado no Figma (arquivo 'Portfólio · atual × proposta v2', linhas 'Notebook · 1366×768' e 'Celular · 390×844'; a linha 'v2' é a referência para desktop 1440×900). Toda seção do portfólio deve caber inteira na tela, sem rolagem vertical, em desktop, notebook e celular. [...] Se for preciso, dar mais liberdade à altura dos componentes para que não quebrem a regra de não haver rolagem vertical na página."

## Definições

- **Desktop**: tamanho de referência 1440×900 (layout v2 atual no Figma).
- **Notebook**: tamanho de referência 1366×768 (linha "Notebook · 1366×768" no Figma).
- **Celular**: tamanho de referência 390×844 (linha "Celular · 390×844" no Figma).
- **Seção**: cada uma das sete telas do portfólio (Home, Sobre, Experiência, Projetos,
  Habilidades, Formação e certificados, Contato). A Intro é a animação de entrada e não é
  alterada por esta spec.
- **Área de conteúdo**: o espaço vertical entre o fim do título da seção e o topo da paginação
  inferior.
- **Paginação inferior**: o controle "‹ 03 / 07 Experiência ›" na base da tela.
- **Valores fixos**: posição e tamanho do título (margem lateral, distância da navbar, tamanho
  da fonte) e o espaço de 24px entre blocos de Formação no celular. Devem ser seguidos à risca.
- **Alturas flexíveis**: altura de cards, fotos, blocos, tags, campos e espaçamentos internos
  que não estão entre os valores fixos. Podem ser reduzidas para garantir que a seção caiba na
  tela.

## Clarifications

### Session 2026-12-15

- Q: No celular, as seções viram telas separadas trocadas pela paginação ou continuam numa
  página com rolagem? → A: Continuam empilhadas numa página única com rolagem vertical e sem
  paginação; cada seção ocupa exatamente uma altura de tela e o conteúdo dela cabe sem rolagem
  interna. A constituição e a spec 001 não mudam.
- Q: Em larguras entre 1024px e 1440px, qual regra define o título: notebook ou desktop v2? →
  A: Pela altura da janela: até 800px de altura vale o notebook (120px / 52px); acima de 800px
  vale o desktop v2.
- Q: Qual o menor tamanho de fonte permitido ao reduzir as alturas flexíveis? → A: Corpo do
  texto nunca abaixo de 12px; rótulos e tags, no mínimo 11px.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Ver cada seção inteira no notebook sem rolar (Priority: P1)

Quem visita o portfólio num notebook (1366×768) vê todo o conteúdo de cada seção sem rolar a
página e muda de seção pela navegação e pela paginação que já existem.

**Why this priority**: o notebook é o tamanho de tela mais comum entre recrutadores, e hoje
partes das seções ficam cortadas ou exigem rolagem nesse tamanho.

**Independent Test**: abrir o site em 1366×768, visitar as sete seções pela paginação e
verificar que nenhuma tem rolagem vertical, que nada é cortado e que nada fica sob a paginação.

**Acceptance Scenarios**:

1. **Given** a janela em 1366×768, **When** o visitante abre qualquer seção, **Then** todo o
   conteúdo aparece sem barra de rolagem vertical e sem nada cortado.
2. **Given** a janela em 1366×768 e uma seção diferente de Intro e Home, **When** ela é exibida,
   **Then** o título fica alinhado à esquerda com margem lateral de 120px, a 24px abaixo da
   navbar, com fonte de 52px.
3. **Given** duas seções quaisquer (exceto Intro e Home) em 1366×768, **When** o visitante
   passa de uma para a outra, **Then** o título ocupa exatamente a mesma posição nas duas.
4. **Given** uma seção em 1366×768, **When** ela é exibida, **Then** o conteúdo abaixo do
   título fica centralizado na horizontal e na vertical dentro da área de conteúdo, e nenhum
   elemento encosta na paginação ou fica por baixo dela.
5. **Given** a seção Projetos em 1366×768, **When** é exibida, **Then** aparecem 3 cards do
   carrossel existente (com setas e contador), centralizados e em escala menor, sem rolagem.

---

### User Story 2 - Ver cada seção inteira no celular sem rolar (Priority: P1)

Quem visita pelo celular (390×844) vê o conteúdo completo da seção atual sem rolar, com layout
adaptado à tela estreita conforme os frames de celular do Figma.

**Why this priority**: boa parte das visitas vem do celular, e o layout atual não segue o
desenho aprovado para esse tamanho.

**Independent Test**: abrir o site em 390×844, visitar as sete seções e verificar que cada uma
cabe inteira na tela, com os layouts de celular descritos nos requisitos.

**Acceptance Scenarios**:

1. **Given** a janela em 390×844, **When** o visitante rola a página até qualquer seção,
   **Then** a seção ocupa exatamente uma altura de tela e todo o conteúdo dela aparece sem
   rolagem interna, sem nada cortado e sem invadir a seção seguinte.
2. **Given** a janela em 390×844 e uma seção diferente de Intro e Home, **When** ela é exibida,
   **Then** o título fica alinhado à esquerda com margem lateral de 24px, a 24px abaixo da
   navbar, com fonte de 26px.
3. **Given** a janela em 390×844, **When** qualquer seção é exibida, **Then** a navbar mostra a
   marca à esquerda e o ícone de menu (hambúrguer) à direita, sem os links na barra.
4. **Given** a seção Experiência em 390×844, **When** o visitante desliza o card para o lado,
   **Then** aparece a próxima experiência, e os pontinhos abaixo do card indicam a experiência
   ativa em vermelho de destaque e as demais em cinza claro.
5. **Given** a seção Experiência em 390×844, **When** o visitante desliza até o fim, **Then**
   todas as experiências podem ser vistas, uma por vez.
6. **Given** a seção Projetos em 390×844, **When** é exibida, **Then** aparece um card por vez,
   com contador no formato "1 de 6", e o bloco de cards fica centralizado na vertical abaixo do
   título.
7. **Given** a seção Formação e certificados em 390×844, **When** é exibida, **Then** os blocos
   MBA, Bacharelado e Certificados em destaque aparecem empilhados logo abaixo do título, com
   24px entre eles, e o texto "Para ver todos os certificados…" não aparece.
8. **Given** a seção Contato em 390×844, **When** é exibida, **Then** o formulário aparece logo
   abaixo do título, seguido do texto de apresentação, dos contatos diretos e do rodapé, tudo
   sem rolagem.

---

### User Story 3 - Manter o desktop fiel ao v2 e cabendo na tela (Priority: P2)

Quem visita num desktop (1440×900) continua vendo o layout v2 aprovado, agora com a garantia
de que nenhuma seção tem rolagem vertical e de que a Home não tem mais o fundo de bambu.

**Why this priority**: o desktop já segue o v2; a mudança aqui é pequena, mas precisa ser
verificada para não regredir.

**Independent Test**: abrir o site em 1440×900, visitar as sete seções e comparar com os frames
v2 do Figma.

**Acceptance Scenarios**:

1. **Given** a janela em 1440×900, **When** o visitante abre qualquer seção, **Then** não há
   rolagem vertical, nada é cortado e nada fica sob a paginação.
2. **Given** qualquer tamanho de tela, **When** a Home é exibida, **Then** ela não tem a imagem
   de fundo de bambu, e a Intro continua como está.

---

### User Story 4 - Telas intermediárias sem rolagem (Priority: P3)

Quem usa uma tela de tamanho diferente dos três de referência vê um layout que se adapta e
mantém a regra de não haver rolagem vertical dentro da seção.

**Why this priority**: os três tamanhos de referência cobrem a maioria das visitas; os demais
precisam apenas funcionar sem quebrar.

**Independent Test**: redimensionar a janela entre os tamanhos de referência e verificar que
nenhuma seção ganha rolagem vertical nem conteúdo cortado.

**Acceptance Scenarios**:

1. **Given** uma janela entre 390px e 1440px de largura e altura de pelo menos 640px,
   **When** qualquer seção é exibida, **Then** não há rolagem vertical nem conteúdo cortado.

---

### Edge Cases

- Altura menor que a de referência para a largura (por exemplo, 1366×650 ou celular com a barra
  do navegador visível): as alturas flexíveis diminuem antes de qualquer conteúdo ser cortado; os
  valores fixos do título continuam iguais.
- Conteúdo mais longo numa seção (por exemplo, uma experiência com descrição maior): o card
  usa as alturas flexíveis e o espaço disponível; o texto nunca fica sob a paginação.
- Experiência no celular com o card em transição de deslize: os pontinhos refletem o card que
  ficou ativo ao fim do gesto.
- Celular em modo paisagem (por exemplo, 844×390): a seção não pode ter rolagem vertical; se o
  conteúdo não couber nem com as alturas flexíveis no mínimo, vale o layout que cabe (ver
  Assumptions).
- Com "reduzir movimento" ativo, o carrossel de Experiência no celular troca de card sem
  animação, e os pontinhos continuam funcionando.

## Requirements *(mandatory)*

### Functional Requirements

**Regra de altura (todas as seções e tamanhos)**

- **FR-001**: Nenhuma seção MUST ter rolagem vertical em 1440×900, 1366×768 e 390×844.
- **FR-002**: Nenhum conteúdo MUST ser cortado, encostar na paginação inferior ou ficar por
  baixo dela.
- **FR-003**: Para cumprir FR-001 e FR-002, as alturas flexíveis (cards, fotos, blocos, tags,
  campos de formulário, espaçamentos internos e escala dos cards de Projetos) MAY ser reduzidas
  em relação ao Figma. A regra de não haver rolagem vertical tem prioridade sobre a altura de
  qualquer componente.
- **FR-004**: A redução das alturas flexíveis MUST NOT alterar os valores fixos (FR-010 a
  FR-012 e FR-081), nem esconder conteúdo que a spec não manda esconder.
- **FR-004a**: A redução MUST NOT deixar o corpo do texto abaixo de 12px nem rótulos e tags
  abaixo de 11px.
- **FR-005**: Em tamanhos intermediários, o layout MUST se adaptar mantendo FR-001 e FR-002.

**Regras gerais de título e conteúdo (todas as seções, exceto Intro e Home)**

- **FR-010**: Notebook: o título da seção MUST ficar alinhado à esquerda, com margem lateral de
  120px, a 24px abaixo da navbar, com fonte de 52px.
- **FR-011**: Celular: o título da seção MUST ficar alinhado à esquerda, com margem lateral de
  24px, a 24px abaixo da navbar, com fonte de 26px.
- **FR-012**: Desktop: o título da seção MUST ficar alinhado à esquerda, logo abaixo da navbar,
  na posição do layout v2.
- **FR-013**: No mesmo tamanho de tela, o título MUST começar na mesma posição em todas as
  seções.
- **FR-014**: O conteúdo abaixo do título MUST ficar centralizado na horizontal e na vertical
  dentro da área de conteúdo; o título não é centralizado. Exceção: Formação e certificados no
  celular (FR-082).
- **FR-015**: Desktop e notebook: a paginação inferior MUST ficar centralizada na base da tela.
  No celular não há paginação inferior (FR-021).
- **FR-016**: A partir de 1024px de largura, a janela com até 800px de altura MUST usar os
  valores de notebook (FR-010), e a janela com mais de 800px de altura MUST usar os valores de
  desktop v2 (FR-012), sem interpolação entre eles.

**Navegação entre seções**

- **FR-020**: Desktop e notebook: a troca de seção continua pela navegação e pela paginação que
  já existem.
- **FR-021**: Celular: as seções continuam empilhadas numa página única com rolagem vertical e
  sem paginação inferior, como na spec 001 (FR-020) e na constituição (Princípio V). Cada seção
  MUST ocupar exatamente uma altura de tela, e o conteúdo dela MUST caber nessa altura sem
  rolagem interna e sem nada cortado. No celular, "sem rolagem vertical" vale para dentro de cada
  seção, não para a página.
- **FR-022**: Celular: a área de conteúdo vai do fim do título até a base da tela da seção;
  nenhum conteúdo pode encostar na base nem invadir a seção seguinte.

**Navbar**

- **FR-030**: Desktop e notebook: marca à esquerda, links e botão "Contato" à direita, como hoje.
- **FR-031**: Celular: marca à esquerda e ícone de menu (hambúrguer) à direita; os links MUST
  NOT aparecer na barra.

**Home**

- **FR-040**: A Home MUST NOT exibir a imagem de fundo de bambu em nenhum tamanho de tela. A
  Intro não muda.
- **FR-041**: Celular: o título do hero MUST ter cerca de 32px, e o samurai do canto MUST NOT
  aparecer.

**Sobre**

- **FR-050**: Desktop e notebook: foto à esquerda e texto à direita, com o conjunto centralizado.
- **FR-051**: Celular: título no topo, depois a foto (cerca de 150px) centralizada e o texto
  embaixo.

**Experiência**

- **FR-060**: Desktop e notebook: grade de cards em 3 colunas, centralizada.
- **FR-061**: Celular: carrossel horizontal com um card por vez, trocado ao deslizar para o
  lado.
- **FR-062**: Celular: abaixo do card MUST haver pontinhos centralizados, um por experiência; o
  ativo na cor de destaque vermelha do site e os demais em cinza claro.
- **FR-063**: Celular: todas as experiências MUST poder ser vistas deslizando.

**Projetos**

- **FR-070**: Todos os tamanhos usam o carrossel existente (setas e contador).
- **FR-071**: Notebook: 3 cards visíveis, centralizados, em escala menor para caber em 768px de
  altura; o título segue FR-010.
- **FR-072**: Celular: um card por vez, contador no formato "1 de 6", bloco de cards
  centralizado na vertical abaixo do título.

**Habilidades**

- **FR-075**: Desktop e notebook: grupos em 3 colunas, centralizados.
- **FR-076**: Celular: grupos em 2 colunas, com tags menores; o bloco "Como trabalho" fica
  centralizado abaixo deles.

**Formação e certificados**

- **FR-080**: Desktop e notebook: duas colunas (formação acadêmica | certificados em destaque),
  como hoje.
- **FR-081**: Celular: blocos empilhados e compactos (MBA, Bacharelado, Certificados em
  destaque), com 24px de espaço entre eles.
- **FR-082**: Celular: os blocos ficam no alto, logo abaixo do título, sem centralização
  vertical.
- **FR-083**: Celular: o bloco de certificados tem a altura do próprio conteúdo, sem espaço
  vazio.
- **FR-084**: Celular: o texto "Para ver todos os certificados…" MUST NOT aparecer.

**Contato**

- **FR-090**: Desktop e notebook: texto e contatos à esquerda, formulário à direita, como hoje.
- **FR-091**: Celular: o formulário aparece primeiro, logo abaixo do título; depois vêm o texto
  de apresentação, os contatos diretos e o rodapé, com fontes e espaçamentos compactos para
  caber sem rolagem.

**Fidelidade visual**

- **FR-100**: Cores, fontes e componentes MUST corresponder aos frames do Figma de cada tamanho
  de referência, exceto pelas alturas flexíveis reduzidas segundo FR-003.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Nos 3 tamanhos de referência, 7 de 7 seções (21 de 21 combinações) aparecem sem
  rolagem vertical, sem conteúdo cortado e sem nada sob a paginação.
- **SC-002**: Em cada tamanho de referência, a posição do título varia 0px entre as seções em
  que a regra geral se aplica.
- **SC-003**: No celular, o visitante consegue ver 100% das experiências deslizando, e os
  pontinhos indicam corretamente a experiência ativa em todas elas.
- **SC-004**: A Home aparece sem o fundo de bambu em 100% dos tamanhos testados.
- **SC-005**: Em pelo menos 6 tamanhos intermediários (por exemplo, 360×640, 414×896, 768×1024,
  1024×768, 1280×720 e 1920×1080), nenhuma seção tem rolagem vertical nem conteúdo cortado.
- **SC-006**: Na comparação lado a lado com os frames do Figma, cores, fontes e componentes
  coincidem em todas as seções dos três tamanhos de referência.

## Assumptions

- O layout de desktop é o v2 atual; esta spec só garante a ausência de rolagem e remove o bambu
  da Home.
- No notebook, Formação e Contato mantêm o arranjo atual. A troca de lados do Contato e a
  compactação dos blocos de Formação estão fora do escopo.
- Larguras entre o celular e o notebook (como tablet em pé) usam o layout de celular, e
  larguras a partir do ponto de troca atual (1024px) usam o layout de notebook/desktop. Entre
  notebook e desktop, a troca é pela altura da janela (FR-016).
- "Cerca de" (32px no hero e 150px na foto) admite ajuste pelas alturas flexíveis (FR-003).
- Abaixo de 640px de altura (ou celular em paisagem), a ausência de rolagem é buscada com as
  alturas flexíveis no mínimo (respeitando FR-004a); se mesmo assim não couber, o caso será tratado no plano.
- Os textos continuam vindo de `referencias/conteudo.md`; nenhum texto novo é criado.
- O menu hambúrguer do celular reaproveita o menu recolhível que já existe.
