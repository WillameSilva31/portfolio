# Feature Specification: Portfólio Pessoal v2

**Feature Branch**: `001-portfolio-v2`

**Created**: 2026-12-14

**Status**: Draft

**Input**: User description: "Nova versão do portfólio, para recrutadores e clientes conhecerem
meu trabalho e entrarem em contato. Textos em referencias/conteudo.md; layout nas telas v2 do
Figma (https://www.figma.com/design/XgcV7iYxH5Woe0OzNp2Z5T/). Sete telas com menu e paginação
horizontal no computador; página única com rolagem vertical no celular; animação de entrada do
samurai na primeira visita; botões e links reais; carrossel de seis projetos; formulário de
contato que entrega a mensagem no e-mail do autor."

**Fontes da verdade**: textos em `referencias/conteudo.md` (usados exatamente como estão); layout,
cores, fontes e hierarquia nas telas v2 do Figma; imagens do samurai em
`referencias/intro/sprites/` (apenas as versões escuras `p1`–`p6`); foto em
`referencias/foto.jpg`; comportamento de referência da animação em
`referencias/intro/samurai-intro.js`.

## Definições

- **Modo computador**: janela com largura a partir de 1024px (inclui tablet deitado). As sete
  telas ficam lado a lado e a troca é horizontal.
- **Modo celular**: janela com largura abaixo de 1024px (mínimo suportado: 360px; inclui
  tablet em pé). As sete
  seções ficam empilhadas numa página única com rolagem apenas vertical.
- **Tela atual**: no modo computador, a tela visível; no modo celular, a seção que ocupa a maior
  parte da área visível.
- **Carregamento da página**: abrir o site ou atualizá-lo (F5). Trocar de tela pelo menu, pela
  paginação ou pelas setas não recarrega a página.

## Clarifications

### Session 2026-12-14

- Q: A partir de que largura de janela o site deve usar o modo computador em vez do modo
  celular? → A: A partir de 1024px; tablet em pé usa o modo celular e tablet deitado usa o
  modo computador.
- Q: No celular, onde o samurai deve ficar depois da animação de entrada? → A: No modo celular
  não há animação de entrada; a Home aparece direto com o samurai parado e pequeno no canto.
- Q: O endereço da página deve mudar conforme a tela, para que "Voltar" e links diretos
  funcionem? → A: Sim; o endereço reflete a tela, links diretos abrem a tela certa e
  "Voltar"/"Avançar" do navegador trocam de tela; no celular, o link rola até a seção.
- Q: A frase da tela Sobre "…mostra o que você sabe o caminho que vai seguir." deve ser
  corrigida? → A: Sim, para "…afinal é explicando que você mostra o que sabe e o caminho que
  vai seguir."; `referencias/conteudo.md` foi atualizado primeiro e segue como fonte da
  verdade.

### Session 2026-12-14 (decisões do plano)

- Q: Vermelho sobre fundo escuro e texto de exemplo reprovam o contraste AA; ajustar? → A:
  Sim: `#ff7070` para vermelho sobre `#333333`; texto de exemplo a 75%.
- Q: Como destacar Contato como tela atual? → A: Sublinhado vermelho abaixo do botão Contato.
- Q: Textos de mensagens e rótulos acessíveis que não estão em `conteudo.md`? → A: Usar as
  propostas do plano, registradas em `referencias/conteudo.md` (seção "Textos de interface").
- Q: Textos antigos no frame Intro do Figma? → A: Usar apenas a v2 (`conteudo.md`).

### Session 2026-12-14 (análise de consistência)

- Q: Textos alternativos das imagens não existem em `conteudo.md`? → A: Aprovados e
  registrados em `conteudo.md` ("Textos alternativos das imagens").
- Q: Grafia do LinkedIn? → A: Minúsculas, no texto e no endereço:
  `https://linkedin.com/in/willamesilvadev`.
- Q: Quantos envios reais validam o formulário? → A: 2 (um local e um no site publicado).
- Q: Limite de tamanho da mensagem? → A: 5000 caracteres (Nome 100, E-mail 254).
- Q: Fundo de bambu da Home? → A: Fica fora; a Home usa só o fundo creme.

### Session 2026-12-14 (pedido do autor após a implementação)

- Q: A animação de entrada toca só na primeira visita? → A: Não. Toca a cada carregamento da
  página na Home do computador, inclusive ao atualizar (F5). Não há mais registro de visita
  no navegador nem o parâmetro `?intro`. Celular, movimento reduzido e link direto para outra
  tela continuam sem animação.
- Q: Quando a paginação aparece se a animação toca? → A: Só depois que a animação termina;
  durante ela, a barra fica oculta e depois surge suavemente.
- Q: O conteúdo das telas Sobre a Contato deve ficar centralizado? → A: Sim, na horizontal:
  o bloco de conteúdo de cada uma dessas seis telas (título incluído) fica no centro da
  largura disponível, com sobra igual dos dois lados. O texto dentro do bloco continua
  alinhado à esquerda. A Home não muda. Motivo: em telas maiores o conteúdo ficava
  deslocado para a esquerda, causando estranheza; a Home já está correta.
- Q: O que abre a pasta de certificados? → A: O próprio cartão "Certificados em destaque" é o
  botão. Ao passar o mouse, o cartão sobe um pouco sobre a sua base escura; ao clicar, ele
  afunda na base e volta (efeito de clique). O texto "Para ver todos os certificados, basta
  clicar aqui ↑" fica abaixo do cartão como indicação, apontando para ele.
- Q: A pasta abre na hora do clique? → A: Não. O cartão afunda, volta a subir e só então,
  1 segundo depois de soltar, a pasta abre em nova aba, para que dê para ver o cartão subir
  de novo. Com "reduzir movimento" não há animação para ver, e a pasta abre na hora.
- Q: O que é padronizar os títulos de Experiência a Contato? → A: Hoje cada título fica numa
  altura diferente (a 1440×900: 73, 48, 131, 153 e 121px do topo da tela), porque cada tela
  centraliza o conteúdo na vertical. Os cinco títulos passam a ficar na mesma posição
  (mesma altura a partir do topo, mesmo tamanho, mesma borda esquerda), com o mesmo espaço
  até o conteúdo abaixo. Trocar de tela não faz mais o título "pular". A tela Sobre fica
  como está (título ao lado da foto).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Conhecer o trabalho navegando pelas sete telas (Priority: P1)

Um recrutador ou cliente abre o portfólio e percorre Home, Sobre, Experiência, Projetos,
Habilidades, Formação e Contato. No computador, troca de tela pelo menu do topo, pela
paginação embaixo ou pelas setas do teclado, e as telas deslizam para o lado. No celular, rola
a página para baixo ou usa o menu recolhível para ir direto a uma seção.

**Why this priority**: é o propósito do portfólio: apresentar o trabalho. Sem conteúdo e
navegação, nada mais tem valor.

**Independent Test**: abrir o site no modo computador e no modo celular, visitar as sete telas
por cada forma de navegação disponível e conferir os textos com `referencias/conteudo.md`.

**Acceptance Scenarios**:

1. **Given** o modo computador na Home, **When** o visitante clica em "Projetos" no menu,
   **Then** as telas deslizam na horizontal até Projetos, o item "Projetos" fica destacado no
   menu e a paginação mostra "04 / 07 Projetos".
2. **Given** o modo computador na tela Experiência, **When** o visitante clica em "próxima" na
   paginação, **Then** a tela Projetos aparece deslizando da direita para a esquerda; **When**
   clica em "anterior", **Then** volta para Experiência deslizando no sentido contrário.
3. **Given** o modo computador com o foco fora de campos de texto, **When** o visitante
   pressiona a seta para a direita ou para a esquerda, **Then** avança ou volta uma tela.
4. **Given** o modo computador na Home, **When** o visitante tenta voltar (paginação "anterior"
   ou seta para a esquerda), **Then** nada acontece e o controle "anterior" aparece
   desabilitado; o mesmo vale para "próxima" na tela Contato.
5. **Given** o modo computador e uma tela cujo conteúdo é mais alto que a janela, **When** o
   visitante rola com o mouse sobre ela, **Then** apenas essa tela rola na vertical; menu e
   paginação continuam visíveis e as outras telas não se movem.
6. **Given** o modo celular, **When** o visitante abre a página, **Then** as sete seções
   aparecem uma abaixo da outra, não há paginação embaixo, não há barra de rolagem horizontal e
   arrastar para o lado não troca de seção.
7. **Given** o modo celular, **When** o visitante abre o menu recolhível e toca em
   "Habilidades", **Then** o menu fecha e a página rola até o início da seção Habilidades.
8. **Given** qualquer modo, **When** o visitante compara cada texto exibido com
   `referencias/conteudo.md`, **Then** todos coincidem, sem textos, datas, projetos ou links
   a mais ou a menos.
9. **Given** qualquer largura entre 360px e 1920px, **When** o visitante percorre o site,
   **Then** nunca surge barra de rolagem horizontal na página.
10. **Given** apenas o teclado, **When** o visitante navega com Tab, **Then** alcança todos os
    itens do menu, da paginação, botões, links e campos, sempre com o foco visível.
11. **Given** o modo computador, **When** o visitante vai para Projetos, **Then** o endereço
    passa a terminar em `#projetos`; **When** clica em "Voltar" do navegador, **Then** retorna
    à tela anterior e o endereço acompanha.
12. **Given** um link terminado em `#contato`, **When** aberto no modo computador, **Then** o
    site abre direto na tela Contato; **When** aberto no modo celular, **Then** a página
    abre rolada até a seção Contato.
13. **Given** o modo computador numa janela de 1920px, **When** o visitante abre qualquer tela
    de Sobre a Contato, **Then** o conteúdo aparece no centro da tela, com o mesmo espaço
    livre à esquerda e à direita, e o título começa na mesma linha vertical que o conteúdo
    abaixo dele; **When** volta à Home, **Then** o texto continua alinhado à esquerda como
    antes.
14. **Given** o modo computador, **When** o visitante passa de Experiência para Projetos,
    Habilidades, Formação e Contato, **Then** o título de cada tela aparece exatamente no
    mesmo lugar (mesma altura, mesma borda esquerda, mesmo tamanho) e o conteúdo começa à
    mesma distância abaixo dele; o título não "pula" ao trocar de tela.

---

### User Story 2 - Acessar links, currículo e certificados (Priority: P1)

O visitante usa os botões e links para ver projetos, baixar o currículo, ver os certificados,
abrir o código do portfólio e chegar ao autor por LinkedIn, GitHub, e-mail ou WhatsApp.

**Why this priority**: é como o visitante aprofunda a avaliação e inicia o contato; link
quebrado prejudica a credibilidade (Princípio III).

**Independent Test**: clicar em cada botão e link do site e confirmar o destino e a forma de
abertura listados abaixo.

**Acceptance Scenarios**:

1. **Given** a Home no modo computador, **When** o visitante clica em "Ver projetos", **Then**
   a tela Projetos é exibida (deslizando); no modo celular, a página rola até a seção Projetos.
2. **Given** a Home, **When** o visitante clica em "Baixar currículo", **Then** o currículo
   (https://drive.google.com/file/d/113o4rrbEw_uus8nwIb4vufei3Uo5yiZg/view?usp=sharing) abre em
   nova aba e o portfólio continua aberto na aba original.
3. **Given** a tela Formação, **When** o visitante clica em qualquer ponto do cartão
   "Certificados em destaque", **Then** a pasta do Drive
   (https://drive.google.com/drive/folders/1uCLxlQ3Y3JfNJSDtWRPXsOw4WggxJZGs?usp=drive_link)
   abre em nova aba.
4. **Given** a tela Contato, **When** o visitante clica em "Código deste portfólio" no rodapé,
   **Then** o repositório público indicado pelo autor (ver FR-033) abre em nova aba e mostra o
   código deste portfólio.
5. **Given** a tela Contato, **When** o visitante clica no LinkedIn, **Then**
   https://linkedin.com/in/willamesilvadev abre em nova aba; **When** clica no GitHub,
   **Then** https://github.com/WillameSilva31 abre em nova aba.
6. **Given** a tela Contato, **When** o visitante clica no e-mail, **Then** o aplicativo de
   e-mail do visitante abre com o destinatário willamesilvaop@gmail.com preenchido.
7. **Given** a tela Contato, **When** o visitante clica no WhatsApp, **Then** abre em nova aba
   uma conversa com o número +55 (98) 98222-1376.
8. **Given** a tela Projetos, **When** o visitante procura botões de link, **Then** apenas
   Tutela F.C exibe "Ver site" (https://tutelafc.com.br) e apenas UAIfood exibe "Código no
   GitHub" (https://github.com/WillameSilva31/cardapio), ambos abrindo em nova aba; os demais
   quatro cartões não exibem botão de link.
9. **Given** a tela Formação no computador, **When** o visitante passa o mouse sobre o cartão
   "Certificados em destaque", **Then** o cartão sobe um pouco sobre a sua base escura;
   **When** pressiona o botão do mouse, **Then** o cartão afunda na base; **When** solta,
   **Then** o cartão volta a subir e, 1 segundo depois de soltar, a pasta abre em nova aba.
   Os cartões de formação ao lado não reagem ao mouse.
10. **Given** a tela Formação usando só o teclado, **When** o visitante chega ao cartão
    "Certificados em destaque" com Tab, **Then** o cartão mostra o foco visível; **When**
    pressiona Enter, **Then** o cartão afunda e volta a subir, e a pasta abre em nova aba
    1 segundo depois.
11. **Given** o visitante acabou de clicar no cartão "Certificados em destaque", **When**
    clica de novo antes de a pasta abrir, **Then** abre uma única aba.
12. **Given** "reduzir movimento" ativo, **When** o visitante clica no cartão, **Then** a
    pasta abre na hora, sem espera.

---

### User Story 3 - Ver os seis projetos no carrossel (Priority: P1)

O visitante vê os seis projetos. No computador, três por vez, avançando com setas; no
celular, todos em lista vertical.

**Why this priority**: Projetos é a tela mais importante para avaliar o trabalho, e o botão
principal da Home aponta para ela.

**Independent Test**: abrir a tela Projetos nos dois modos e percorrer todos os cartões.

**Acceptance Scenarios**:

1. **Given** a tela Projetos no modo computador, **When** ela é aberta, **Then** mostra os
   cartões 1 a 3, o contador "1–3 de 6", a seta "anterior" desabilitada e a seta "próxima"
   habilitada.
2. **Given** os cartões 1–3 visíveis, **When** o visitante clica em "próxima", **Then** os
   cartões deslizam suavemente para o lado, passam a ser exibidos os cartões 4 a 6, o contador
   mostra "4–6 de 6", a seta "próxima" fica desabilitada e a "anterior" habilitada.
3. **Given** três cartões visíveis no modo computador, **When** o visitante compara os
   cartões, **Then** título, descrição, tags e link (quando existe) começam na mesma altura
   em todos os três, mesmo com textos de tamanhos diferentes.
4. **Given** a seção Projetos no modo celular, **When** o visitante rola, **Then** os seis
   cartões aparecem um abaixo do outro, sem setas e sem contador.
5. **Given** os cartões de "IA para análise de documentos jurídicos" e "Gestão do ciclo de vida
   de contratos", **When** exibidos, **Then** mostram "Projeto interno · Porto do Itaqui" no
   lugar da imagem; o cartão Tutela F.C mostra "Tutela F.C" sobre fundo escuro; Pouso Obras
   Sociais, UAIfood e WriteIm mostram suas imagens com texto alternativo.
6. **Given** os controles do carrossel, **When** usados apenas com teclado, **Then** as setas
   do carrossel são alcançáveis por Tab, acionáveis por Enter/Espaço e anunciam seu estado
   desabilitado.

---

### User Story 4 - Enviar uma mensagem pelo formulário de contato (Priority: P2)

O visitante preenche Nome, E-mail e Mensagem e envia. A mensagem chega ao e-mail do autor, e o
visitante vê na própria página se está enviando, se deu certo ou se falhou.

**Why this priority**: é o canal mais direto de conversão, mas os links de contato (P1) já
permitem o contato mesmo sem o formulário.

**Independent Test**: enviar uma mensagem de teste e confirmar o recebimento em
willamesilvaop@gmail.com; simular falha de envio e confirmar o estado de erro.

**Acceptance Scenarios**:

1. **Given** o formulário preenchido com dados válidos, **When** o visitante clica em
   "Enviar mensagem", **Then** o botão mostra o estado "enviando" e fica desabilitado; ao
   terminar, aparece na página uma mensagem de sucesso, o formulário é limpo, e a mensagem
   chega a willamesilvaop@gmail.com contendo nome, e-mail e texto do visitante.
2. **Given** algum campo vazio, **When** o visitante tenta enviar, **Then** nada é enviado e
   cada campo vazio exibe, junto a ele, a indicação de que é obrigatório.
3. **Given** um e-mail inválido (ex.: "joao@", "joao.com"), **When** o visitante tenta enviar,
   **Then** nada é enviado e o campo E-mail exibe a indicação de formato inválido.
4. **Given** um envio em andamento, **When** o visitante clica de novo em enviar ou pressiona
   Enter, **Then** nenhum segundo envio é feito.
5. **Given** uma falha no envio (ex.: sem internet), **When** o envio termina, **Then** aparece
   na página uma mensagem de erro com orientação para tentar de novo ou usar os outros canais
   de contato, e o nome, o e-mail e a mensagem digitados continuam nos campos.
6. **Given** qualquer resultado do envio, **When** ele é exibido, **Then** não é usada janela
   de alerta do navegador e o resultado é anunciado a leitores de tela.

---

### User Story 5 - Ver a animação de entrada do samurai ao abrir a Home (Priority: P3)

Sempre que a página é carregada na Home do computador (inclusive ao atualizar com F5), a tela começa preta, um feixe branco a corta, o samurai aparece, golpeia,
dá um mortal e pousa no canto inferior direito da Home; os textos surgem depois e o samurai
fica "respirando" no canto.

**Why this priority**: reforça a identidade visual e deixa uma boa impressão, mas o portfólio
cumpre seu objetivo sem ela.

**Independent Test**: abrir o site, assistir à animação, atualizar a página (F5) e
confirmar que ela toca de novo; repetir com "reduzir movimento" ativo
no sistema.

**Acceptance Scenarios**:

1. **Given** o carregamento da página na Home, no modo computador, sem preferência por menos movimento,
   **When** o site abre,
   **Then** a sequência é, em ordem: tela preta desde o primeiro quadro (nunca branca); um
   feixe branco corta a tela uma única vez; o samurai aparece com a espada erguida e depois na
   pose do corte, que fica visível por mais tempo que a pose anterior; ele dá um mortal,
   diminui de tamanho e pousa no canto inferior direito da Home, espelhando a posição do botão
   "Ver projetos"; em seguida, os textos da Home surgem aos poucos.
2. **Given** a animação em qualquer momento, **When** observada quadro a quadro, **Then** o
   samurai aparece sempre em preto (nunca em versão clara sobre fundo preto), não há piscadas
   nem fundo branco, e o feixe não reaparece.
3. **Given** a animação terminada, **When** o visitante permanece na Home, **Then** o samurai
   continua no canto com um movimento sutil de "respiração", indefinidamente.
4. **Given** um visitante que já viu a animação, **When** atualiza a página (F5) na Home,
   **Then** a animação toca de novo; **When** só troca de tela pelo menu, pela paginação ou
   pelas setas, **Then** a animação não toca (a página não é recarregada).
5. **Given** o sistema com "reduzir movimento" ativo, **When** o site abre, **Then** não há
   animação de entrada nem "respiração": a Home aparece direto, com o samurai parado no canto.
6. **Given** a animação em andamento, **When** o visitante usa o teclado, um leitor de tela ou
   o menu, **Then** o conteúdo já está acessível e a navegação funciona; a animação não
   bloqueia cliques nem foco.
7. **Given** o modo celular, **When** o site abre, **Then** não há
   animação de entrada nem "respiração": a Home aparece direto, com o samurai parado, em
   tamanho pequeno, no canto inferior direito da seção Home, sem cobrir textos nem botões.

---

### Edge Cases

- Largura exatamente 1024px: usa o modo computador; 1023px usa o modo celular.
- Janela redimensionada entre os modos: o visitante continua na mesma tela/seção que estava
  vendo, sem rolagem horizontal residual.
- Setas do teclado com o foco num campo do formulário: movem o cursor no texto e não trocam de
  tela.
- Tela atual é a Home ou a Contato: o controle sem destino ("anterior" na Home, "próxima" em
  Contato) fica desabilitado.
- Cliques rápidos repetidos em "próxima" ou no menu: o site termina em uma tela válida, sem
  parar entre duas telas.
- Imagem de projeto que não carrega: o cartão mantém o tamanho e exibe o texto alternativo.
- Redimensionar a janela durante a visita
  não inicia nem interrompe a animação.
- Abrir ou atualizar a página com um link direto para outra tela (ex.: `#projetos`): a tela
  pedida abre direto, sem animação.
- Endereço com identificador desconhecido (ex.: `#blog`): abre a Home.
- Visitante que bloqueia o armazenamento do navegador: a animação pode tocar a cada visita,
  mas o site continua funcionando.
- Menu recolhível aberto no celular: fecha com Esc, ao tocar num item ou no botão de fechar,
  e o foco volta ao botão do menu.
- Mensagem do formulário com caracteres especiais/emoji: é enviada sem perda. Os campos têm
  limite de tamanho (Nome 100, E-mail 254, Mensagem 5000 caracteres); o campo não aceita
  digitar além do limite.
- Altura de janela pequena no modo computador (ex.: 1366×600): a tela que não couber rola na
  vertical, sem cortar conteúdo.

## Requirements *(mandatory)*

### Functional Requirements

**Conteúdo**

- **FR-001**: O site MUST exibir sete telas, nesta ordem: Home, Sobre, Experiência, Projetos,
  Habilidades, Formação e Contato, com os textos de `referencias/conteudo.md` exatamente como
  estão.
- **FR-002**: O layout, as cores (`#333333`, `#fffdd0`, `#d31717`) e as fontes (Shojumaru nos
  títulos, Arimo no texto) MUST seguir as telas v2 do Figma (só os frames com prefixo `v2`,
  sem o fundo de bambu da Home),
  com estes ajustes de contraste aprovados pelo autor: texto vermelho sobre fundo `#333333`
  usa `#ff7070`; o texto de exemplo dos campos usa 75% de opacidade.
- **FR-003**: A tela Sobre MUST exibir a foto `referencias/foto.jpg` em formato redondo,
  recortada no rosto e nos ombros, com texto alternativo.
- **FR-004**: A tela Experiência MUST listar as seis experiências na ordem de
  `conteudo.md`, cada uma com período, cargo, empresa, descrição e tags.
- **FR-005**: A tela Habilidades MUST exibir os seis grupos de habilidades e o bloco "Como
  trabalho".
- **FR-006**: A tela Formação MUST exibir as duas formações, os certificados em destaque e o
  botão para a pasta de certificados.
- **FR-007**: A tela Contato MUST exibir o texto "Vamos conversar?", os quatro canais de
  contato, o formulário e o rodapé "© 2026 Willame Silva Oliveira Filho · Tijolo por tijolo. 🧱"
  com o link "Código deste portfólio" exibido conforme FR-033.
- **FR-008**: Nas telas Sobre, Experiência, Projetos, Habilidades, Formação e Contato, o bloco
  de conteúdo (título e tudo abaixo dele) MUST ficar centralizado na horizontal, com a mesma
  sobra à esquerda e à direita, em qualquer largura de janela; o título MUST se alinhar à
  borda esquerda do bloco que encabeça. O texto dentro do bloco MUST continuar alinhado à
  esquerda (parágrafos, listas, cartões e formulário não passam a ter texto centralizado).
  As margens mínimas de FR-070 e do Figma continuam valendo. A Home MUST NOT mudar.
- **FR-009**: Nas telas Experiência, Projetos, Habilidades, Formação e Contato, o título MUST
  ficar na mesma posição em todas: no modo computador, a 48px do topo da área de conteúdo
  (logo abaixo do menu, como no Figma), com o mesmo tamanho e a mesma borda esquerda do
  bloco centralizado (FR-008); o conteúdo abaixo do título MUST começar à mesma distância
  dele em todas as cinco telas (32px). O conteúdo dessas telas deixa de ser centralizado na
  vertical e passa a começar logo abaixo do título; o que sobrar de altura fica embaixo.
  No modo celular, o mesmo espaço entre título e conteúdo vale para as cinco seções. A
  Home e a tela Sobre MUST NOT mudar.
- > **Substituídos pela spec 002** (`specs/002-portfolio-responsivo`): FR-008 e FR-009 (posição
  > do título e conteúdo começando no topo) → spec 002 FR-010 a FR-016 (título em posição fixa,
  > conteúdo centralizado na vertical); a grade de 1 coluna no celular e o samurai da Home no
  > celular (design.md › Celular) → spec 002 FR-041, FR-061 e FR-076.

**Navegação (modo computador)**

- **FR-010**: O menu no topo MUST ficar sempre visível e destacar o item da tela atual.
  "Willame Silva" no menu leva à Home. Quando a tela atual é Contato, o botão Contato
  (sempre vermelho) ganha um sublinhado vermelho (`#ff7070`) abaixo dele.
- **FR-011**: A paginação embaixo MUST ter "anterior", "próxima" e a posição no formato
  "NN / 07 Nome da tela" (ex.: "04 / 07 Projetos").
- **FR-012**: As telas MUST trocar deslizando na horizontal, no sentido da navegação, ao usar
  o menu, a paginação ou as setas ← e → do teclado.
- **FR-013**: A tela cujo conteúdo não couber na altura da janela MUST rolar na vertical de
  forma independente; nenhuma rolagem horizontal da página é permitida.
- **FR-014**: O endereço da página MUST refletir a tela atual com os identificadores `#home`,
  `#sobre`, `#experiencia`, `#projetos`, `#habilidades`, `#formacao` e `#contato`. Abrir um
  endereço com identificador MUST exibir a tela correspondente (no modo celular, rolar até a
  seção); "Voltar" e "Avançar" do navegador MUST trocar de tela no modo computador.
  Identificador ausente ou desconhecido abre a Home.

**Navegação (modo celular)**

- **FR-020**: As sete seções MUST ficar empilhadas numa página única, com rolagem apenas
  vertical, sem paginação embaixo e sem gesto de arrastar para o lado.
- **FR-021**: O menu MUST virar um menu recolhível; tocar num item MUST fechar o menu e rolar
  a página até a seção correspondente.
- **FR-022**: O item da seção atual MUST ficar destacado no menu recolhível.

**Botões e links**

- **FR-030**: "Ver projetos" MUST levar à tela/seção Projetos.
- **FR-031**: "Baixar currículo" MUST abrir o currículo em nova aba.
- **FR-032**: O botão de certificados é o próprio cartão "Certificados em destaque": clicar
  em qualquer ponto dele MUST abrir a pasta do Drive em nova aba. O cartão MUST ter três
  estados visíveis: parado (como no Figma); mouse por cima (sobe um pouco sobre a sua base
  escura); pressionado (afunda na base e volta ao soltar). Com "reduzir movimento" ativo, o
  cartão MUST NOT se deslocar e indica o mouse por cima sem movimento. O cartão MUST ser
  alcançável por Tab, com foco visível, e acionável por Enter; leitores de tela MUST anunciar
  o título do cartão e que abre em nova aba (FR-036). O texto "Para ver todos os
  certificados, basta clicar aqui ↑" MUST continuar abaixo do cartão como indicação, sem ser
  um segundo link. Os cartões de formação MUST NOT ter esses efeitos.
  A pasta MUST abrir 1 segundo depois de o visitante soltar o clique (ou pressionar Enter),
  para que o cartão seja visto voltando a subir; durante essa espera, cliques repetidos
  MUST NOT abrir mais de uma aba, e a abertura MUST NOT ser barrada pelo navegador. Com
  "reduzir movimento" ativo, a pasta MUST abrir na hora. Abrir em nova aba pelos atalhos do
  navegador (botão do meio, Ctrl+clique, menu "Abrir em nova aba") MUST continuar
  funcionando na hora, sem espera.
- **FR-033**: "Código deste portfólio" MUST abrir em nova aba o repositório público que o autor
  indicar: https://github.com/WillameSilva31/portfolio (confirmado pelo autor em 14/12/2026). O código deste portfólio MUST
  ser enviado para esse repositório antes da entrega. Enquanto o repositório não estiver
  definido, público e com o código, o link MUST NOT ser exibido (Princípio III).
- **FR-034**: LinkedIn, GitHub e WhatsApp MUST abrir em nova aba; o e-mail MUST abrir o
  aplicativo de e-mail com o destinatário preenchido.
- **FR-035**: Um projeto MUST exibir botão de site apenas se tiver site publicado e botão de
  código apenas se tiver repositório público, conforme a coluna "Link" de `conteudo.md`.
- **FR-036**: Todo link que abre em nova aba MUST indicar isso a leitores de tela.

**Projetos**

- **FR-040**: A tela Projetos MUST exibir os seis cartões de `conteudo.md`, cada um com
  origem, título, descrição, tags e link (se houver), e com a área de imagem definida no
  item "Projetos" de `conteudo.md`.
- **FR-041**: No modo computador, o carrossel MUST mostrar três cartões por vez, com setas que
  deslizam os cartões suavemente e um contador no formato "1–3 de 6".
- **FR-042**: A seta sem destino MUST ficar desabilitada.
- **FR-043**: Nos cartões visíveis lado a lado, título, descrição, tags e link MUST começar na
  mesma altura.
- **FR-044**: No modo celular, os seis cartões MUST ficar um abaixo do outro, sem setas e sem
  contador. **Substituído pela spec 002 FR-072** (um card por vez, com setas e contador "1 de 6").

**Formulário de contato**

- **FR-050**: O formulário MUST ter os campos Nome, E-mail e Mensagem, todos obrigatórios, com
  os textos de exemplo de `conteudo.md` e o botão "Enviar mensagem".
- **FR-051**: O envio MUST fazer a mensagem chegar ao e-mail willamesilvaop@gmail.com, com nome,
  e-mail e texto do visitante, e permitir responder diretamente ao visitante.
- **FR-052**: O formulário MUST recusar envio com campo vazio ou e-mail em formato inválido,
  indicando o problema junto ao campo, e MUST limitar o tamanho dos campos (Nome 100,
  E-mail 254, Mensagem 5000 caracteres).
- **FR-053**: O formulário MUST mostrar, dentro da página e sem janelas de alerta, os estados
  "enviando", "sucesso" e "erro".
- **FR-054**: O formulário MUST impedir envio duplicado enquanto um envio está em andamento.
- **FR-055**: Em caso de erro, os dados digitados MUST ser mantidos; em caso de sucesso, os
  campos MUST ser limpos.
- **FR-056**: O formulário MUST ter proteção básica contra envios automatizados (spam) sem
  exigir etapa extra do visitante.

**Animação de entrada**

- **FR-060**: A cada carregamento da página (abrir ou atualizar) na Home, no modo computador, sem preferência por menos movimento, o
  site MUST exibir a
  sequência: tela preta → feixe branco corta a tela uma vez → samurai com a espada erguida →
  samurai na pose do corte (mais longa) → mortal com redução de tamanho → pouso no canto
  inferior direito da Home, espelhando o botão "Ver projetos" → textos da Home surgem aos
  poucos.
- **FR-061**: O samurai MUST aparecer sempre nas versões escuras (`p1`–`p6`); as versões
  claras MUST NOT ser usadas.
- **FR-062**: A animação MUST NOT ter piscadas, fundo branco no início ou repetição do feixe.
- **FR-063**: Após o pouso, o samurai MUST permanecer no canto com uma "respiração" sutil e
  contínua.
- **FR-064**: Quem tem "reduzir movimento" ativo MUST ver a Home direto, com o samurai parado
  no canto. Trocar de tela dentro do site não recarrega a página e MUST NOT tocar a animação.
- **FR-065**: A animação MUST NOT bloquear o acesso ao conteúdo: menu, links e leitores de
  tela funcionam durante ela, e o samurai é decorativo (ignorado por leitores de tela).
- **FR-066**: No modo celular, o site MUST NOT exibir a animação de entrada nem a
  "respiração"; a Home MUST aparecer direto com o samurai parado, pequeno, no canto inferior
  direito da seção Home, sem cobrir textos nem botões.
- **FR-067**: Enquanto a animação de entrada toca, a paginação do computador (setas e posição)
  MUST ficar oculta e fora da ordem do Tab; ela MUST surgir suavemente assim que a animação
  termina. Sem animação, a paginação aparece desde o início. As setas do teclado e o menu
  continuam funcionando durante a animação (FR-065).

**Qualidade transversal**

- **FR-070**: O site MUST funcionar de 360px a 1920px sem barra de rolagem horizontal.
- **FR-071**: Todas as interações MUST ser possíveis por teclado, com foco sempre visível.
- **FR-072**: Imagens informativas MUST ter texto alternativo; o contraste MUST atender WCAG
  2.1 AA.
- **FR-073**: Com "reduzir movimento" ativo, os deslizamentos de tela e de carrossel MUST virar
  trocas instantâneas.

### Key Entities *(include if feature involves data)*

- **Tela/Seção**: número de ordem (01–07), nome no menu, conteúdo.
- **Experiência**: período, cargo, empresa, contexto, descrição, tags.
- **Projeto**: origem e ano, título, descrição, tags, imagem ou texto substituto, link de site
  (opcional), link de código (opcional).
- **Grupo de habilidades**: nome do grupo e lista de habilidades.
- **Formação**: curso, instituição, período, situação/nota.
- **Certificado em destaque**: descrição e emissor/ano.
- **Canal de contato**: tipo (e-mail, WhatsApp, LinkedIn, GitHub), texto exibido, destino.
- **Mensagem de contato**: nome, e-mail, texto; não é armazenada pelo site, apenas entregue
  por e-mail.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% dos textos, datas, projetos e links exibidos coincidem com
  `referencias/conteudo.md`, sem nenhum item a mais.
- **SC-002**: 100% dos botões e links abrem o destino correto, na aba correta, em teste manual
  de todos eles nos dois modos.
- **SC-003**: Em 9 larguras testadas (360, 390, 768, 1023, 1024, 1280, 1440, 1680 e 1920px),
  nenhuma apresenta barra de rolagem horizontal.
- **SC-004**: Um visitante chega a qualquer uma das sete telas em no máximo 1 clique ou toque
  a partir de qualquer outra.
- **SC-005**: 2 de 2 mensagens de teste reais (uma local, uma no site publicado) chegam ao e-mail do autor em
  até 5 minutos, e cada envio mostra o resultado ao visitante em até 10 segundos.
- **SC-006**: O conteúdo da Home pode ser lido e acionado em até 2 segundos após o carregamento
  numa conexão 4G típica, com ou sem a animação de entrada.
- **SC-007**: A animação de entrada termina em até 6 segundos e aparece uma vez por
  carregamento da página na Home do computador; com "reduzir movimento" ativo ou no modo celular, aparece 0
  vezes.
- **SC-008**: Todas as interações do site podem ser concluídas apenas com o teclado, e a
  verificação automática de acessibilidade não aponta erros de contraste ou de texto
  alternativo.
- **SC-009**: Nas larguras 1024, 1280, 1440, 1680 e 1920px, as seis telas de Sobre a Contato
  têm o conteúdo centralizado: a diferença entre o espaço livre à esquerda e à direita do
  bloco é de no máximo 2px; a 1440px, a posição do conteúdo coincide com o Figma.
- **SC-010**: Em 1280×720, 1440×900 e 1920×1080, os títulos das cinco telas de Experiência a
  Contato ficam na mesma posição (diferença de no máximo 1px na altura e na borda
  esquerda), e o espaço entre título e conteúdo é o mesmo nas cinco.
- **SC-011**: Em 10 de 10 cliques no cartão "Certificados em destaque" (mouse e Enter), o
  cartão é visto afundando e voltando a subir antes de a pasta abrir, a pasta abre em
  1 segundo (±0,2 s) depois de soltar, e cada clique abre exatamente uma aba.

## Assumptions

- O envio do formulário usa um serviço externo de envio de e-mail configurado por variáveis
  de ambiente (Princípios IV e VIII); a escolha do serviço fica para o plano.
- As imagens de Pouso Obras Sociais, UAIfood e WriteIm vêm do site atual
  (`https://willamesilva.netlify.app/assets/projects/`) e serão otimizadas e incluídas no
  próprio projeto.
- O repositório do código deste portfólio ainda não está definido: o autor vai informar qual
  usar, e só então o código será enviado para lá e o link "Código deste portfólio" ativado.
  O endereço que aparece em `conteudo.md` não deve ser usado até essa confirmação.
- O comportamento e o tempo de referência da animação estão em
  `referencias/intro/samurai-intro.js` (palco 1440×900, duração ≈ 5 s).
- A espera antes de abrir a pasta de certificados é de 1 segundo (escolha do autor), e não maior: os
  navegadores só deixam um site abrir uma aba nova pouco tempo depois do clique, e uma
  espera longa faria a aba ser barrada como pop-up. Se 1 segundo ainda for barrado em algum
  navegador comum, o plano reduz a espera até não ser.
- Fora do escopo: painel administrativo, login, blog e vários idiomas.
